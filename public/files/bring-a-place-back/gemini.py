#!/usr/bin/env python3
"""Make a picture from a photo, or a video from a picture, with Google's Gemini API.

  python3 gemini.py key                                  save your API key (typing is hidden) and test it for free
  python3 gemini.py picture photo.jpg prompt.txt out.jpg
  python3 gemini.py video   picture.jpg prompt.txt out.mp4 [seconds]
  python3 gemini.py spent                                show the running total

No packages to install. Stops before it would pass SPEND_CAP (in dollars, default 1.50).
Prices are the list prices from December 2026. Check https://ai.google.dev/gemini-api/docs/pricing
"""
import base64, getpass, json, mimetypes, os, pathlib, sys, time, urllib.error, urllib.request

API = os.environ.get("GEMINI_API_BASE", "https://generativelanguage.googleapis.com/v1beta")
PICTURE_MODEL = os.environ.get("PICTURE_MODEL", "gemini-nano-banana-3")
VIDEO_MODEL = os.environ.get("VIDEO_MODEL", "gemini-omni-1.2-flash")
PICTURE_PRICE = 0.034            # per picture
VIDEO_PRICE = 0.07               # per second at 720p
CAP = float(os.environ.get("SPEND_CAP", "1.50"))
KEY_FILE = pathlib.Path.home() / ".config" / "gemini-key"
LEDGER = pathlib.Path("spent.json")


def key():
    k = os.environ.get("GEMINI_API_KEY") or (KEY_FILE.read_text().strip() if KEY_FILE.exists() else "")
    if not k:
        sys.exit("No API key yet. Run: python3 gemini.py key")
    return k


def request(path, body=None, k=None):
    data = json.dumps(body).encode() if body is not None else None
    headers = {"Content-Type": "application/json", "x-goog-api-key": k or key()}
    with urllib.request.urlopen(urllib.request.Request(API + path, data=data, headers=headers), timeout=900) as r:
        return json.load(r)


def save_key():
    k = getpass.getpass("Paste your Gemini API key (it won't show) and press Return: ").strip()
    try:
        request("/models?pageSize=1", k=k)
    except urllib.error.HTTPError as e:
        sys.exit(f"Google refused that key (error {e.code}). Nothing was saved.")
    KEY_FILE.parent.mkdir(parents=True, exist_ok=True)
    KEY_FILE.touch(mode=0o600)
    KEY_FILE.write_text(k)
    KEY_FILE.chmod(0o600)
    print("Key works. Saved to", KEY_FILE)


def ledger():
    return json.loads(LEDGER.read_text()) if LEDGER.exists() else []


def total():
    return sum(cost for _, cost in ledger())


def find(node, kind):
    """Find the finished picture or video in the reply, skipping the input we sent."""
    if isinstance(node, dict):
        if node.get("type") == kind and node.get("data"):
            return node["data"]
        node = [v for name, v in node.items() if name != "input"]
    if isinstance(node, list):
        for item in node:
            hit = find(item, kind)
            if hit:
                return hit
    return None


def make(kind, image, prompt_file, out, seconds=8):
    cost = PICTURE_PRICE if kind == "image" else round(seconds * VIDEO_PRICE, 4)
    if total() + cost > CAP:
        sys.exit(f"Stopped: ${total():.2f} spent, and this costs ${cost:.2f}. That would pass the ${CAP:.2f} limit.")
    if kind == "image":
        model, form = PICTURE_MODEL, {"type": "image", "mime_type": "image/jpeg", "aspect_ratio": "16:9"}
    else:
        model, form = VIDEO_MODEL, {"type": "video", "resolution": "720p", "duration": f"{seconds}s", "aspect_ratio": "16:9"}
    body = {
        "model": model,
        "input": [
            {"type": "image", "data": base64.b64encode(pathlib.Path(image).read_bytes()).decode(),
             "mime_type": mimetypes.guess_type(image)[0] or "image/jpeg"},
            {"type": "text", "text": pathlib.Path(prompt_file).read_text()},
        ],
        "response_format": form,
    }
    try:
        reply = request("/interactions", body)
    except urllib.error.HTTPError as e:
        sys.exit(f"Google said no (error {e.code}): {e.read()[:400].decode(errors='replace')}")
    # From here on Google may charge, so count the cost even if the result is lost.
    LEDGER.write_text(json.dumps(ledger() + [[out, cost]]))
    waited = 0
    while reply.get("status") in ("in_progress", "queued") and waited < 900:
        time.sleep(8)
        waited += 8
        reply = request("/interactions/" + reply["id"])
    data = find(reply.get("steps", reply), kind)
    if not data:
        sys.exit(f"No {kind} came back. Status: {reply.get('status')}. {json.dumps(reply)[-300:]}")
    pathlib.Path(out).write_bytes(base64.b64decode(data))
    print(f"Saved {out}. Spent so far: ${total():.2f} of ${CAP:.2f}")


if __name__ == "__main__":
    a = sys.argv[1:]
    if a == ["key"]:
        save_key()
    elif a == ["spent"]:
        print(f"${total():.2f}")
    elif len(a) == 4 and a[0] == "picture":
        make("image", *a[1:])
    elif len(a) in (4, 5) and a[0] == "video":
        make("video", *a[1:4], seconds=int(a[4]) if len(a) == 5 else 8)
    else:
        sys.exit(__doc__)
