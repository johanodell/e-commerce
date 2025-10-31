# E-Commerce Portal Application

A lightweight Node.js e-commerce web application designed for demonstrating zero-downtime rolling updates with Ansible Automation Platform and KubeVirt.

## Features

- Express.js-based web server
- Health check endpoint for load balancer monitoring
- Product catalog with REST API
- Server information display
- Request logging
- Graceful shutdown handling

## Available Versions

### v1.0.0 (Purple Theme)
- **Color Scheme**: Purple gradient (#667eea, #764ba2)
- **Products**: 4 items (Gaming Laptop, Smartphone Pro, Wireless Headphones, Smart Watch Ultra)
- **Design**: Classic layout with basic features

### v2.0.0 (Green Theme)
- **Color Scheme**: Green/Teal gradient (#11998e, #38ef7d)
- **Products**: 8 items (added 4K Monitor, Mechanical Keyboard, Gaming Mouse, USB Microphone)
- **New Features**:
  - "What's New" section highlighting version changes
  - Stock availability indicators
  - Low stock warnings
  - Enhanced animations and hover effects
  - Improved visual design

## Quick Start

### Local Development

```bash
# Clone the repository
git clone <your-repo-url>
cd ecommerce-portal-app

# Choose a version
cd v1.0.0   # or v2.0.0

# Install dependencies
npm install

# Start the application
npm start
```

The application will be available at `http://localhost:3000`

### Endpoints

- `GET /` - Main web interface
- `GET /health` - Health check endpoint (returns JSON)
- `GET /api/products` - Product catalog API

## Deployment with Ansible

### Initial Deployment (v1.0.0)

```bash
ansible-playbook playbooks/webapp-setup-3.yaml \
  -e git_repo=https://your-git-server/ecommerce-portal-app.git \
  -e git_branch=main \
  -e app_version=v1.0.0 \
  -e git_checkout_path=v1.0.0
```

### Rolling Update to v2.0.0

```bash
ansible-playbook playbooks/webapp-rolling-update-k8s-fixed.yaml \
  -e git_repo=https://your-git-server/ecommerce-portal-app.git \
  -e git_branch=main \
  -e app_version=v2.0.0 \
  -e git_checkout_path=v2.0.0 \
  -e update_type=code
```

## Git Repository Setup

### Initialize the Repository

```bash
cd ecommerce-portal-app

# Initialize Git repository
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: E-Commerce Portal v1.0.0 and v2.0.0"

# Add remote (replace with your Git server URL)
git remote add origin https://your-git-server/ecommerce-portal-app.git

# Push to remote
git push -u origin main
```

### Tag Versions

```bash
# Tag v1.0.0
git tag -a v1.0.0 -m "Release v1.0.0 - Purple theme, 4 products"

# Tag v2.0.0
git tag -a v2.0.0 -m "Release v2.0.0 - Green theme, 8 products, enhanced UI"

# Push tags
git push origin --tags
```

## Using with Ansible Playbooks

### Option 1: Deploy Specific Version

Modify your `webapp-setup-3.yaml` or `webapp-rolling-update-k8s-fixed.yaml` to use Git:

```yaml
vars:
  git_repo: "https://your-git-server/ecommerce-portal-app.git"
  git_branch: "main"
  git_checkout_path: "v1.0.0"  # or "v2.0.0"
  app_version: "1.0.0"
```

The playbook will:
1. Clone the repository
2. Copy files from the specified version directory to `/opt/ecommerce-portal/`
3. Install dependencies with `npm install`
4. Start/restart the service

### Option 2: Deploy Using Git Tags

```yaml
vars:
  git_repo: "https://your-git-server/ecommerce-portal-app.git"
  git_branch: "v1.0.0"  # Use tag as branch
  app_version: "1.0.0"
```

### Example Playbook Task

```yaml
- name: Clone application from Git
  ansible.builtin.git:
    repo: "{{ git_repo }}"
    dest: "/tmp/ecommerce-portal-repo"
    version: "{{ git_branch }}"
    force: yes

- name: Copy application files from version directory
  ansible.builtin.copy:
    src: "/tmp/ecommerce-portal-repo/{{ git_checkout_path }}/"
    dest: "{{ app_dir }}/"
    remote_src: yes
    owner: "{{ app_user }}"
    group: "{{ app_user }}"
```

## Architecture

This application is designed to run on:

- **Platform**: Fedora 41 / RHEL 10 virtual machines
- **Container Platform**: KubeVirt on OpenShift
- **Load Balancer**: MetalLB LoadBalancer Service
- **Orchestration**: Ansible Automation Platform 2.6

### High Availability Setup

- **VMs**: 3 web servers (web-01, web-02, web-03)
- **Load Balancer**: MetalLB with ClientIP session affinity
- **Updates**: Rolling updates with zero downtime
- **Health Checks**: Continuous monitoring via `/health` endpoint

## Rolling Update Process

The zero-downtime rolling update works as follows:

1. **Drain**: Remove one server from load balancer by changing pod label to `tier=maintenance`
2. **Update**: Pull new code from Git, install dependencies
3. **Restart**: Restart the application service
4. **Health Check**: Verify application is healthy
5. **Restore**: Add server back to load balancer with `tier=webserver` label
6. **Repeat**: Move to next server

During the entire process, traffic continues to flow to the remaining servers with zero failures.

## Dependencies

- **Node.js**: >= 16.0.0
- **npm**: Latest stable
- **express**: ^4.18.2

## Environment Variables

- `PORT` - Server port (default: 3000)
- `LOG_DIR` - Log directory path (default: ./logs)

## Monitoring

### Health Check

```bash
curl http://localhost:3000/health
```

Response:
```json
{
  "status": "healthy",
  "hostname": "web-01.example.com",
  "uptime": 12345,
  "timestamp": "2024-01-15T10:30:00.000Z",
  "version": "2.0.0"
}
```

### Access Logs

Logs are written to `${LOG_DIR}/access.log` in the format:
```
2024-01-15T10:30:00.000Z - GET / - 10.250.0.25
```

## License

MIT

## Support

For issues and questions, contact your IT Operations team.

---

**Powered by Ansible Automation Platform 2.6**
