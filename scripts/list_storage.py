
import os
from supabase import create_client, Client
from dotenv import load_dotenv

load_dotenv('.env.local')

url: str = os.environ.get("NEXT_PUBLIC_SUPABASE_URL")
key: str = os.environ.get("SUPABASE_SERVICE_ROLE_KEY") or os.environ.get("NEXT_PUBLIC_SUPABASE_ANON_KEY")

if not url or not key:
    print("Error: Missing credentials in .env.local")
    exit(1)

supabase: Client = create_client(url, key)

bucket_name = "Michelangelo"

try:
    print(f"Listing files in bucket '{bucket_name}'...")
    files = supabase.storage.from_(bucket_name).list(path="videos") 
    # Try 'images' folder first as per upload script logic
    # Also try root
    root_files = supabase.storage.from_(bucket_name).list()
    
    all_files = []
    if files:
        for f in files:
            all_files.append(f"videos/{f['name']}")
    if root_files:
        for f in root_files:
            all_files.append(f['name'])
            
    print("Found files:")
    for f in all_files:
        print(f)
        
except Exception as e:
    print(f"Error listing bucket: {e}")
