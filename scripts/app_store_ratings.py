#!/usr/bin/env python3
"""App Store ratings from Apple's public lookup service. Standard library only.

  app_store_ratings.py --country de --search "Example Charge" ["Other Company" ...]
  app_store_ratings.py --country de --id 123456789 [987654321 ...]

Prints tab-separated: id, name, publisher, rating, count, last update, bundle.
Exits 1 if any request failed, so "no result" is never mistaken for "couldn't check".
"""
import argparse
import json
import sys
import urllib.parse
import urllib.request


def get(path, params):
    url = f"https://itunes.apple.com/{path}?{urllib.parse.urlencode(params)}"
    with urllib.request.urlopen(url, timeout=20) as response:
        return json.load(response)["results"]


def show(apps):
    if not apps:
        print("no match in this country's store")
    for a in apps:
        print("\t".join(str(v) for v in (
            a.get("trackId"), a.get("trackName"), a.get("sellerName"),
            round(a.get("averageUserRating") or 0, 2), a.get("userRatingCount"),
            (a.get("currentVersionReleaseDate") or "")[:10], a.get("bundleId"))))


def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("--country", required=True, help="two-letter store country, e.g. us, in, de")
    g = p.add_mutually_exclusive_group(required=True)
    g.add_argument("--search", nargs="+", metavar="NAME")
    g.add_argument("--id", nargs="+", metavar="ID")
    a = p.parse_args()
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8")  # Windows consoles default to a legacy code page
    jobs = ([(t, "search", {"term": t, "country": a.country, "entity": "software", "limit": 4}) for t in a.search]
            if a.search else [(i, "lookup", {"id": i, "country": a.country}) for i in a.id])
    failed = False
    for label, path, params in jobs:
        print(f"== {label}")
        try:
            show(get(path, params))
        except Exception as e:
            failed = True
            print(f"FAILED: {e}")
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
