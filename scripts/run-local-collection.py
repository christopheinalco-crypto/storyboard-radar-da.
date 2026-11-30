#!/usr/bin/env python3
"""Refresh public research reports locally. Never publish or access GitHub credentials."""
import argparse
import datetime as dt
import json
import os
from pathlib import Path
import subprocess
import sys

ROOT = Path(__file__).resolve().parents[1]
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("--sources", action="store_true", help="Refresh coverage, inspections and brief")
parser.add_argument("--rss", action="store_true", help="Refresh the RSS report")
args = parser.parse_args()

def report(name):
    try:
        return json.loads((ROOT / "data" / (name + ".json")).read_text(encoding="utf-8"))
    except (OSError, ValueError):
        return {}

now = dt.datetime.now(dt.timezone.utc)
def fresh(value):
    try:
        date = dt.datetime.fromisoformat(value.replace("Z", "+00:00"))
        return 0 <= (now - date).total_seconds() <= 3600
    except (ValueError, TypeError, AttributeError):
        return False

coverage, inspections, brief, rss = (report(n) for n in
    ("source-coverage", "project-inspections", "editorial-brief", "collection_report"))
coherent = bool(coverage.get("wave_id")) and coverage.get("wave_id") == inspections.get("wave_id") == brief.get("wave_id") and coverage.get("checked_at") == brief.get("coverage_checked_at")
sources_needed = not coherent or not all(fresh(value) for value in
    (coverage.get("checked_at"), inspections.get("updated_at"), brief.get("prepared_at"))) or coverage.get("target_met") is not True
rss_needed = not fresh(rss.get("collected_at")) or not rss.get("rss_sources_parsed", 0)
forced = args.sources or args.rss
do_sources = args.sources if forced else sources_needed
do_rss = args.rss if forced else rss_needed
env = dict(os.environ, PYTHONUTF8="1")
if do_sources:
    env["RADAR_WAVE_ID"] = "local-" + now.strftime("%Y%m%dT%H%M%SZ")
    for script in ("collect_sources.py", "radar_pipeline.py", "inspect_projects.py", "build_editorial_brief.py"):
        subprocess.run([sys.executable, str(ROOT / "scripts" / script)], cwd=ROOT, env=env, check=True)
if do_rss:
    subprocess.run([sys.executable, str(ROOT / "scripts" / "collect_radar.py")],
                   cwd=ROOT, env=dict(env, RADAR_RSS_ONLY="1"), check=True)
subprocess.run(["node", "scripts/check-collection-freshness.cjs"], cwd=ROOT, check=True)
print(json.dumps({"execution": "local", "sources_refreshed": bool(do_sources),
                  "rss_refreshed": bool(do_rss), "editorial_publication": False}))
