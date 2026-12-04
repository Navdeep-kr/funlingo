import zipfile, os, shutil

zip_path = 'd:/funlingo/funlingo_flutter_complete.zip'
temp_dir = 'd:/funlingo/temp_zip_extract'

if os.path.exists(temp_dir):
    shutil.rmtree(temp_dir)

print("Extracting zip...")
with zipfile.ZipFile(zip_path, 'r') as z:
    z.extractall(temp_dir)

# Update index.html, sw.js, manifest.webmanifest, icons
shutil.copyfile('d:/funlingo/index.html', os.path.join(temp_dir, 'flutter_funlingo/assets/web/index.html'))
shutil.copyfile('d:/funlingo/privacy.html', os.path.join(temp_dir, 'flutter_funlingo/assets/web/privacy.html'))
shutil.copyfile('d:/funlingo/sw.js', os.path.join(temp_dir, 'flutter_funlingo/assets/web/sw.js'))
shutil.copyfile('d:/funlingo/manifest.webmanifest', os.path.join(temp_dir, 'flutter_funlingo/assets/web/manifest.webmanifest'))
shutil.copyfile('d:/funlingo/icon-192.png', os.path.join(temp_dir, 'flutter_funlingo/assets/web/icon-192.png'))
shutil.copyfile('d:/funlingo/icon-512.png', os.path.join(temp_dir, 'flutter_funlingo/assets/web/icon-512.png'))

# Update modular styles/ and scripts/
for folder in ['styles', 'scripts']:
    dst_dir = os.path.join(temp_dir, 'flutter_funlingo/assets/web', folder)
    os.makedirs(dst_dir, exist_ok=True)
    for fn in os.listdir(os.path.join('d:/funlingo', folder)):
        shutil.copyfile(os.path.join('d:/funlingo', folder, fn), os.path.join(dst_dir, fn))

# Update assets/speakquest
target_assets_dir = os.path.join(temp_dir, 'flutter_funlingo/assets/web/assets/speakquest')
os.makedirs(target_assets_dir, exist_ok=True)

src_assets_dir = 'd:/funlingo/assets/speakquest'
if os.path.exists(src_assets_dir):
    for f in os.listdir(src_assets_dir):
        shutil.copyfile(os.path.join(src_assets_dir, f), os.path.join(target_assets_dir, f))

# Re-pack zip
print("Repacking zip...")
shutil.make_archive('d:/funlingo/funlingo_flutter_complete_new', 'zip', temp_dir)
shutil.move('d:/funlingo/funlingo_flutter_complete_new.zip', zip_path)

# Cleanup
shutil.rmtree(temp_dir)
print("Successfully synced funlingo_flutter_complete.zip!")
