"""Optional starter for the fictional R-03 print job.

Python 3.10+. Install cryptography and jwcrypto in your own environment.
Complete the three small functions below. No network access is required
to process the job. All input is game data in the same folder as this file.
"""

import base64
import csv
import io
import json
from pathlib import Path

from cryptography.hazmat.primitives import hashes
from cryptography.hazmat.primitives.kdf.hkdf import HKDF
from jwcrypto import jwe, jwk

ROOT = Path(__file__).resolve().parent
JOB = json.loads((ROOT / "job.json").read_text(encoding="utf-8"))


def raw(text):
    return base64.urlsafe_b64decode(text + "=" * (-len(text) % 4))


def reel_bytes():
    """Return 48 bytes in the order specified by the physical tickets."""
    raise NotImplementedError("Set the ticket order and combine the decoded bytes.")


def make_key(info):
    """Derive the 32-byte AES key for this direction."""
    raise NotImplementedError("Derive the key with the given info.")


def trace(records):
    """Return all CSV records in print order, without changing their fields."""
    raise NotImplementedError("Rebuild the path.")


def as_jwk(key):
    if len(key) != 32:
        raise ValueError("Expected a 256-bit key.")
    return jwk.JWK(kty="oct", k=base64.urlsafe_b64encode(key).rstrip(b"=").decode())


def read_jwe(text, key):
    token = jwe.JWE(algs=["dir", "A256GCM"])
    token.deserialize(text, key=as_jwk(key))
    return token.payload.decode("utf-8")


def write_jwe(text, key):
    token = jwe.JWE(text.encode("utf-8"), protected={"alg": "dir", "enc": "A256GCM"})
    token.add_recipient(as_jwk(key))
    return token.serialize(compact=True)


def main():
    read = make_key(JOB["read"])
    if read_jwe(JOB["sample"], read) != JOB["check"]:
        raise ValueError("Unexpected sample.")
    print("Sample OK")
    original = read_jwe(JOB["queue"], read)
    print(original)
    records = list(csv.DictReader(io.StringIO(original)))
    result = trace(records)
    out = io.StringIO()
    writer = csv.DictWriter(out, fieldnames=["id", "next", "x", "y"], lineterminator="\n")
    writer.writeheader()
    writer.writerows(result)
    reply = write_jwe(out.getvalue(), make_key(JOB["print"]))
    (ROOT / "reply.jwe").write_text(reply, encoding="ascii")
    print("Load reply.jwe in the game.")


if __name__ == "__main__":
    main()
