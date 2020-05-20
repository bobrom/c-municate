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

# Configuration

The config files are read in the following order:

- `./config/default.yaml`
- `./config/${NODE_ENV}.yaml`, if `NODE_ENV` is set
- `./config/local.yaml`

The following needs to be added to `default.yaml` to change port and hostname:

```yaml
port: '3001'
hostname: '192.168.0.5'
```

# Multiple Instances and Redis

Redis can be used to allow users connected to different instances to connect.
The following needs to be added to `default.yaml` to enable Redis:

```yaml
store:
  type: redis
  host: 127.0.0.1   # redis host
  port: 6379        # redis port
  prefix: peercalls # all instances must use the same prefix
```

# Logging

TODO

# TURN Server

When a direct connection cannot be established, it might be help to use a TURN
server. 

Here are the steps to install a TURN server on Ubuntu/Debian Linux:

```bash
sudo apt install coturn
```

Use the following configuration as a template for `/etc/turnserver.conf`:

```bash
lt-cred-mech
use-auth-secret
static-auth-secret=PASSWORD
realm=example.com
total-quota=300
cert=/etc/letsencrypt/live/rtc.example.com/fullchain.pem
pkey=/etc/letsencrypt/live/rtc.example.com/privkey.pem
log-file=/dev/stdout
no-multicast-peers
proc-user=turnserver
proc-group=turnserver
```

Change the `PASSWORD`, `realm`  and paths to server certificates.

Use the following configuration for Peer Calls:

```yaml
iceServers:
- url: 'turn:rtc.example.com'
  urls: 'turn:rtc.example.com'
  username: 'example'
  secret: 'PASSWORD'
  auth: 'secret'
```

Finally, enable and start the `coturn` service:

```bash
sudo systemctl enable coturn
sudo systemctl start coturn
```
