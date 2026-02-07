import os
from dotenv import load_dotenv
from supabase import create_client

load_dotenv('.env.local')

url = os.environ.get("NEXT_PUBLIC_SUPABASE_URL")
key = os.environ.get("NEXT_PUBLIC_SUPABASE_ANON_KEY")

print(f"Testing connection to: {url}")
# Only printing first few chars of key for security
print(f"Using Key: {key[:10]}...") 

try:
    supabase = create_client(url, key)
    print("Client created. Attempting to list buckets...")
    buckets = supabase.storage.list_buckets()
    print("Success!")
    print(f"Buckets found: {[b.name for b in buckets]}")
except Exception as e:
    print(f"Error: {e}")
