# C-MUNICATE

# Stack

 - Express
 - Socket.IO
 - React
 - Redux
 - TypeScript

# Installation & Running

## From Git Source

```bash
npm install

# for production
npm run build
npm start

# for development
npm run start:dev
```

Open browser url `http://localhost:3000/`

## Building Docker Image

```bash
docker build -t c-municate .
docker run --rm -it -p 3000:3000 c-municate:latest
```
