"""Backend API tests for VIGSHAKRI inquiry endpoints."""
import os
import pytest
import requests
from datetime import datetime

BASE_URL = os.environ.get('REACT_APP_BACKEND_URL', 'https://talk-now-57.preview.emergentagent.com').rstrip('/')
API = f"{BASE_URL}/api"


@pytest.fixture(scope="module")
def session():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


# -------- Health --------
class TestHealth:
    def test_root(self, session):
        r = session.get(f"{API}/")
        assert r.status_code == 200
        data = r.json()
        assert data.get("message") == "VIGSHAKRI API is running"


# -------- Inquiry CRUD --------
class TestInquiries:
    created_id = None

    def test_create_inquiry_full_payload(self, session):
        payload = {
            "name": "TEST_John Doe",
            "company": "TEST Sdn Bhd",
            "email": "test_john@example.com",
            "phone": "+60123456789",
            "training_interest": "Generative AI & LLMs",
            "mode": "Corporate On-Site",
            "participants": "15",
            "message": "TEST: Need AI training",
        }
        r = session.post(f"{API}/inquiries", json=payload)
        assert r.status_code == 200, r.text
        data = r.json()
        assert "id" in data and isinstance(data["id"], str) and len(data["id"]) > 0
        assert "created_at" in data
        assert data["name"] == payload["name"]
        assert data["email"] == payload["email"]
        assert data["company"] == payload["company"]
        assert data["phone"] == payload["phone"]
        assert data["training_interest"] == payload["training_interest"]
        assert data["mode"] == payload["mode"]
        assert data["participants"] == payload["participants"]
        assert data["message"] == payload["message"]
        TestInquiries.created_id = data["id"]

    def test_create_inquiry_minimal(self, session):
        payload = {"name": "TEST_Minimal", "email": "test_min@example.com"}
        r = session.post(f"{API}/inquiries", json=payload)
        assert r.status_code == 200, r.text
        data = r.json()
        assert data["name"] == "TEST_Minimal"
        assert data["email"] == "test_min@example.com"
        assert data["company"] is None

    def test_create_inquiry_missing_name_fails(self, session):
        r = session.post(f"{API}/inquiries", json={"email": "x@y.com"})
        assert r.status_code == 422

    def test_list_inquiries_returns_array(self, session):
        r = session.get(f"{API}/inquiries")
        assert r.status_code == 200
        data = r.json()
        assert isinstance(data, list)
        assert len(data) >= 1
        # Confirm the previously created inquiry is present
        ids = [i.get("id") for i in data]
        assert TestInquiries.created_id in ids
        # No mongo _id leak
        for it in data:
            assert "_id" not in it
            assert "id" in it
            assert "name" in it
            assert "email" in it

    def test_list_inquiries_sorted_desc(self, session):
        r = session.get(f"{API}/inquiries")
        data = r.json()
        if len(data) >= 2:
            d0 = datetime.fromisoformat(data[0]["created_at"].replace("Z", "+00:00"))
            d1 = datetime.fromisoformat(data[1]["created_at"].replace("Z", "+00:00"))
            assert d0 >= d1, "List should be sorted newest first"

    def test_inquiries_stats(self, session):
        r = session.get(f"{API}/inquiries/stats")
        assert r.status_code == 200
        data = r.json()
        assert "total" in data
        assert isinstance(data["total"], int)
        assert data["total"] >= 2  # We've created at least 2
