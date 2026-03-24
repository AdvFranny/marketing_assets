from fastapi.testclient import TestClient
import sys
import os

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..')))

from backend.main import app

client = TestClient(app)

def run_tests():
    with TestClient(app) as client:
        print("Testing GET /api/assets/")
        response = client.get("/api/assets/")
        assert response.status_code == 200, f"Expected 200 but got {response.status_code}"
        
        print("Testing POST /api/assets/upload")
        response = client.post(
            "/api/assets/upload", 
            files={"file": ("test_hero.png", b"fake png content", "image/png")}
        )
        assert response.status_code == 200, f"Expected 200 but got {response.status_code}"
        
        data = response.json()
        assert data["filename"] == "test_hero.png"
        assert "url" in data
        assert len(data["tags"]) > 0
        
        print("All backend API tests passed successfully!")

if __name__ == "__main__":
    run_tests()
