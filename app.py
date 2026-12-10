from flask import Flask, render_template, request, redirect, url_for
import sqlite3
import re
import os
import shutil

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

app = Flask(
    __name__,
    template_folder=os.path.join(BASE_DIR, "templates"),
    static_folder=os.path.join(BASE_DIR, "static"),
)

# Use /tmp on Vercel (writable), local spotit.db on your PC
LOCAL_DB = os.path.join(BASE_DIR, "spotit.db")
if os.environ.get("VERCEL"):
    DATABASE = "/tmp/spotit.db"
    if not os.path.exists(DATABASE) and os.path.exists(LOCAL_DB):
        shutil.copyfile(LOCAL_DB, DATABASE)
else:
    DATABASE = LOCAL_DB


# ---------------- DATABASE ----------------

def get_db():
    conn = sqlite3.connect(DATABASE)
    conn.row_factory = sqlite3.Row
    return conn


def initialize_database():
    conn = get_db()
    conn.execute("""
        CREATE TABLE IF NOT EXISTS items (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            item_type TEXT NOT NULL,
            name TEXT NOT NULL,
            category TEXT NOT NULL,
            color TEXT NOT NULL,
            location TEXT NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    """)
    conn.commit()
    conn.close()


# Run database setup on startup (works on both Vercel and local)
initialize_database()


# ---------------- TRIE DATA STRUCTURE ----------------

class TrieNode:
    def __init__(self):
        self.children = {}
        self.words = set()


class Trie:
    def __init__(self):
        self.root = TrieNode()

    def insert(self, word):
        word = word.lower()
        node = self.root

        for char in word:
            if char not in node.children:
                node.children[char] = TrieNode()

            node = node.children[char]
            node.words.add(word)

    def search(self, prefix):
        prefix = prefix.lower()
        node = self.root

        for char in prefix:
            if char not in node.children:
                return set()

            node = node.children[char]

        return node.words


# ---------------- KEYWORD EXTRACTION ----------------

def get_keywords(name):
    return set(re.findall(r"[a-z0-9]+", name.lower()))


# ---------------- SIMILARITY SCORING ----------------

def calculate_score(item1, item2):
    score = 0

    if item1["category"].strip().lower() == item2["category"].strip().lower():
        score += 2

    if item1["color"].strip().lower() == item2["color"].strip().lower():
        score += 1

    if item1["location"].strip().lower() == item2["location"].strip().lower():
        score += 1

    words1 = get_keywords(item1["name"])
    words2 = get_keywords(item2["name"])

    if words1.intersection(words2):
        score += 1

    return score


# ---------------- INDIVIDUAL MATCHING ENGINE ----------------

def find_matches(item_id):
    conn = get_db()

    item = conn.execute(
        "SELECT * FROM items WHERE id = ?",
        (item_id,)
    ).fetchone()

    if item is None:
        conn.close()
        return []

    opposite_type = "found" if item["item_type"] == "lost" else "lost"

    candidates = conn.execute("""
        SELECT * FROM items
        WHERE item_type = ?
        AND LOWER(TRIM(category)) = LOWER(TRIM(?))
    """, (opposite_type, item["category"])).fetchall()

    conn.close()

    matches = []

    for candidate in candidates:
        score = calculate_score(item, candidate)

        if score > 0:
            matches.append({
                "item": candidate,
                "score": score
            })

    matches.sort(key=lambda result: result["score"], reverse=True)

    return matches


# ---------------- GLOBAL SMART MATCHING ----------------

def get_smart_matches():
    conn = get_db()

    lost_items = conn.execute("""
        SELECT * FROM items
        WHERE LOWER(item_type) = 'lost'
        ORDER BY id DESC
    """).fetchall()

    found_items = conn.execute("""
        SELECT * FROM items
        WHERE LOWER(item_type) = 'found'
        ORDER BY id DESC
    """).fetchall()

    conn.close()

    smart_matches = []

    for lost in lost_items:
        for found in found_items:
            if lost["category"].strip().lower() != found["category"].strip().lower():
                continue

            score = calculate_score(lost, found)

            if score > 0:
                smart_matches.append({
                    "lost": lost,
                    "found": found,
                    "score": score
                })

    smart_matches.sort(key=lambda match: match["score"], reverse=True)

    return smart_matches


# ---------------- PREFIX SEARCH ----------------

def search_items(prefix):
    conn = get_db()
    rows = conn.execute("SELECT * FROM items").fetchall()
    conn.close()

    trie = Trie()

    for row in rows:
        words = get_keywords(row["name"])
        for word in words:
            trie.insert(word)

    matching_names = trie.search(prefix)

    results = []

    for row in rows:
        words = get_keywords(row["name"])
        if words.intersection(matching_names):
            results.append(row)

    return results


# ---------------- DASHBOARD DATA ----------------

def get_dashboard_data():
    conn = get_db()

    items = conn.execute("""
        SELECT * FROM items
        ORDER BY id DESC
    """).fetchall()

    conn.close()

    total = len(items)
    lost_count = sum(1 for item in items if item["item_type"] == "lost")
    found_count = sum(1 for item in items if item["item_type"] == "found")

    return items, total, lost_count, found_count


# ---------------- HOME PAGE ----------------

@app.route("/")
@app.route("/api/index")
def home():
    items, total, lost_count, found_count = get_dashboard_data()
    query = request.args.get("q", "").strip()
    search_results = search_items(query) if query else []
    smart_matches = get_smart_matches()

    return render_template(
        "index.html",
        items=items,
        total=total,
        lost_count=lost_count,
        found_count=found_count,
        query=query,
        search_results=search_results,
        smart_matches=smart_matches
    )


# ---------------- ADD LOST / FOUND ITEM ----------------

@app.route("/add", methods=["POST"])
def add_item():
    item_type = request.form.get("item_type", "").lower()
    name = request.form.get("name", "").strip()
    category = request.form.get("category", "").strip()
    color = request.form.get("color", "").strip()
    location = request.form.get("location", "").strip()

    if (
        item_type not in ("lost", "found")
        or not name
        or not category
        or not color
        or not location
    ):
        return "Please enter all item details correctly.", 400

    conn = get_db()

    cursor = conn.execute("""
        INSERT INTO items
        (item_type, name, category, color, location)
        VALUES (?, ?, ?, ?, ?)
    """, (item_type, name, category, color, location))

    item_id = cursor.lastrowid

    conn.commit()
    conn.close()

    return redirect(url_for("show_matches", item_id=item_id))


# ---------------- DISPLAY INDIVIDUAL MATCHES ----------------

@app.route("/matches/<int:item_id>")
def show_matches(item_id):
    conn = get_db()

    item = conn.execute(
        "SELECT * FROM items WHERE id = ?",
        (item_id,)
    ).fetchone()

    conn.close()

    if item is None:
        return "Item not found.", 404

    matches = find_matches(item_id)
    smart_matches = get_smart_matches()
    items, total, lost_count, found_count = get_dashboard_data()

    return render_template(
        "index.html",
        selected_item=item,
        matches=matches,
        items=items,
        total=total,
        lost_count=lost_count,
        found_count=found_count,
        query="",
        search_results=[],
        smart_matches=smart_matches
    )


# ---------------- RUN WEBSITE ----------------

if __name__ == "__main__":
    print("SpotIt website is starting...")
    print("Open http://127.0.0.1:5000 in your browser")
    app.run(debug=True)