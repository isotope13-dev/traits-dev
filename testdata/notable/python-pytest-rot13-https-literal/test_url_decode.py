import codecs

import pytest


def test_rot13_scheme_is_decoded():
    # Quoted ROT13 input for the decoder under test.
    assert codecs.decode("uggcf://docs.example.com/guide", "rot13") == "https://docs.example.com/guide"
