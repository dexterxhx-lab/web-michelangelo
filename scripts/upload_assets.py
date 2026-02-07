import os
import mimetypes
from supabase import create_client, Client
from dotenv import load_dotenv

load_dotenv('.env.local')

url: str = os.environ.get("NEXT_PUBLIC_SUPABASE_URL")
key: str = os.environ.get("SUPABASE_SERVICE_ROLE_KEY") or os.environ.get("NEXT_PUBLIC_SUPABASE_ANON_KEY")

if not url or not key:
    print("Error: Missing credentials in .env.local")
    exit(1)

print(f"Using key: {key[:10]}...")

supabase: Client = create_client(url, key)

def upload_directory(base_dir):
    bucket_name = "Michelangelo"
    print(f"Starting upload from {base_dir} to bucket '{bucket_name}' (target)...")
    
    # Verify bucket exists
    try:
        buckets = supabase.storage.list_buckets()
        bucket_names = [b.name for b in buckets]
        print(f"INFO: Available buckets in project: {bucket_names}")
        
        if bucket_name not in bucket_names:
            print(f"Warning: Bucket '{bucket_name}' not found in list.")
            # Simple heuristic
            for name in bucket_names:
                if "imagenes" in name and "video" in name:
                    print(f"Found similar bucket '{name}', switching to it.")
                    bucket_name = name
                    break
    except Exception as e:
        print(f"Bucket check skipped/failed: {e}")

    success_count = 0
    fail_count = 0

    for root, dirs, files in os.walk(base_dir):
        for file in files:
            # Skip hidden files
            if file.startswith('.'):
                continue
                
            local_path = os.path.join(root, file)
            
            # Create relative path for storage (e.g. images/pizzas/1.jpg)
            # We want to strip 'public/' prefix to keep structure clean in bucket
            # if base_dir is 'public/images', we want 'images/...' or just root?
            # User wants 'public/images' -> bucket matching structure.
            # Let's map 'public/images/foo.png' -> 'images/foo.png' inside bucket.
            
            # Calculate relative path from 'public/'
            # root might be 'public/images/pizzas'
            # rel_path = 'images/pizzas/1.jpg'
            rel_path = os.path.relpath(local_path, 'public')
            
            mime_type, _ = mimetypes.guess_type(local_path)
            if not mime_type:
                mime_type = 'application/octet-stream'

            try:
                with open(local_path, 'rb') as f:
                    print(f"Uploading {rel_path}...", end='', flush=True)
                    response = supabase.storage.from_(bucket_name).upload(
                        path=rel_path,
                        file=f,
                        file_options={"content-type": mime_type, "upsert": "true"}
                    )
                    print(" OK")
                    success_count += 1
            except Exception as e:
                print(f" FAILED: {str(e)}")
                fail_count += 1

    print(f"\nUpload complete. Success: {success_count}, Failed: {fail_count}")

if __name__ == "__main__":
    upload_directory("public/images")
