
import re
from collections import defaultdict

# ==========================================
# SPOTIT - LOST AND FOUND MATCHER
# Team: Byte Crew
# ==========================================

# 1. HASH MAPS
items = {}
by_category = defaultdict(set)

next_id = 1

# 2. TRIE DATA STRUCTURE
class TrieNode:
    def __init__(self):
        self.children = {}
        self.item_ids = set()

class Trie:
    def __init__(self):
        self.root = TrieNode()

    def insert(self, word, item_id):
        node = self.root

        for char in word.lower():
            if char not in node.children:
                node.children[char] = TrieNode()

            node = node.children[char]
            node.item_ids.add(item_id)

    def search_prefix(self, prefix):
        node = self.root

        for char in prefix.lower():
            if char not in node.children:
                return []

            node = node.children[char]

        return list(node.item_ids)

name_trie = Trie()

# 3. HELPER FUNCTIONS
def get_keywords(name):
    return set(re.findall(r"[a-z0-9]+", name.lower()))

def store_item(item_type, name, category, color, location):
    global next_id

    item_id = next_id
    next_id += 1

    item = {
        "id": item_id,
        "type": item_type,
        "name": name.strip(),
        "category": category.strip().lower(),
        "color": color.strip().lower(),
        "location": location.strip().lower()
    }

    items[item_id] = item

    # Store item in category hash map
    by_category[item["category"]].add(item_id)

    # Insert every name word into Trie
    for word in get_keywords(name):
        name_trie.insert(word, item_id)

    return item_id

# 4. SIMILARITY SCORING
def calculate_score(item1, item2):
    score = 0

    # Same category: +2
    if item1["category"] == item2["category"]:
        score += 2

    # Same color: +1
    if item1["color"] == item2["color"]:
        score += 1

    # Same location: +1
    if item1["location"] == item2["location"]:
        score += 1

    # At least one shared keyword: +1
    keywords1 = get_keywords(item1["name"])
    keywords2 = get_keywords(item2["name"])

    if keywords1.intersection(keywords2):
        score += 1

    return score

# 5. FIND MATCHES
def find_matches(item_id):
    if item_id not in items:
        print("Item not found.")
        return

    current = items[item_id]

    opposite_type = (
        "found" if current["type"] == "lost" else "lost"
    )

    candidates = []

    # Search only the same category
    category_items = by_category[current["category"]]

    for candidate_id in category_items:
        if candidate_id == item_id:
            continue

        candidate = items[candidate_id]

        if candidate["type"] != opposite_type:
            continue

        score = calculate_score(current, candidate)

        if score > 0:
            candidates.append((score, candidate))

    # Highest score first
    candidates.sort(
        key=lambda result: result[0],
        reverse=True
    )

    print("\nTop matches for:",
          current["name"], f"({current['location'].title()})")

    if not candidates:
        print("No matching items found.")
        return

    for position, (score, candidate) in enumerate(candidates, 1):
        print(
            f"{position}. {candidate['name']} - "
            f"{candidate['location'].title()} "
            f"Score: {score}/5"
        )

# 6. ADD LOST ITEM
def add_lost_item():
    print("\n--- REPORT LOST ITEM ---")

    name = input("Item name: ")
    category = input("Category: ")
    color = input("Color: ")
    location = input("Last seen location: ")

    item_id = store_item(
        "lost", name, category, color, location
    )

    print("\nLost item added successfully!")
    find_matches(item_id)

# 7. ADD FOUND ITEM
def add_found_item():
    print("\n--- REPORT FOUND ITEM ---")

    name = input("Item name: ")
    category = input("Category: ")
    color = input("Color: ")
    location = input("Found location: ")

    item_id = store_item(
        "found", name, category, color, location
    )

    print("\nFound item added successfully!")
    find_matches(item_id)

# 8. PREFIX SEARCH USING TRIE
def prefix_search():
    prefix = input("\nEnter item name prefix: ").strip()

    if not prefix:
        print("Please enter a prefix.")
        return

    matching_ids = name_trie.search_prefix(prefix)

    print("\nPrefix search results:")

    if not matching_ids:
        print("No items found.")
        return

    for item_id in sorted(matching_ids):
        item = items[item_id]

        print(
            f"ID: {item_id} | "
            f"{item['name']} | "
            f"{item['type'].title()} | "
            f"{item['location'].title()}"
        )

# 9. DISPLAY ALL ITEMS
def display_items():
    print("\n--- ALL REPORTED ITEMS ---")

    if not items:
        print("No items available.")
        return

    for item_id, item in items.items():
        print(
            f"\nID: {item_id}"
            f"\nType: {item['type'].title()}"
            f"\nName: {item['name']}"
            f"\nCategory: {item['category'].title()}"
            f"\nColor: {item['color'].title()}"
            f"\nLocation: {item['location'].title()}"
        )

# 10. LOAD DEMO DATA
def load_demo_data():
    if items:
        print("\nDemo data can only be loaded into an empty project.")
        return

    # Lost item
    lost_id = store_item(
        "lost",
        "Blue Water Bottle",
        "Bottle",
        "Blue",
        "Library"
    )

    # Found items
    store_item(
        "found",
        "Blue Bottle",
        "Bottle",
        "Blue",
        "Library"
    )

    store_item(
        "found",
        "Black Bottle",
        "Bottle",
        "Black",
        "Canteen"
    )

    print("\nDemo data loaded successfully!")

    find_matches(lost_id)

# 11. MAIN MENU
def main():
    while True:
        print("\n================================")
        print("       SPOTIT - BYTE CREW")
        print("    LOST AND FOUND MATCHER")
        print("================================")

        print("1. Report Lost Item")
        print("2. Report Found Item")
        print("3. Prefix Search")
        print("4. Find Matches")
        print("5. Display All Items")
        print("6. Load Demo Data")
        print("7. Exit")

        choice = input("\nEnter your choice: ").strip()

        if choice == "1":
            add_lost_item()

        elif choice == "2":
            add_found_item()

        elif choice == "3":
            prefix_search()

        elif choice == "4":
            try:
                item_id = int(input("Enter item ID: "))
                find_matches(item_id)
            except ValueError:
                print("Please enter a valid numeric ID.")

        elif choice == "5":
            display_items()

        elif choice == "6":
            load_demo_data()

        elif choice == "7":
            print("\nThank you for using SpotIt!")
            print("Team Byte Crew")
            break

        else:
            print("\nInvalid choice. Please try again.")

if __name__ == "__main__":
    main()