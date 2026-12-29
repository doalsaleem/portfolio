PUBLISH (free, GitHub Pages)
1. Create a public repository and upload everything in this folder.
2. Settings > Pages > Deploy from branch > main / root.

MANAGE
Open <your-site>/admin.html. Create a fine-grained token at github.com/settings/personal-access-tokens
limited to this one repository, with "Contents: Read and write". Sign in, edit, press Publish changes.
Keep the token private. The first project in the list is the featured one.

PREVIEW ON YOUR COMPUTER
python3 -m http.server   then open http://localhost:8000
