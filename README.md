# Kubernetes Practice - TypeScript Express.js API

A TypeScript Express.js microservice running on Kubernetes for learning and practice purposes.

## Project Structure

- `/minikube` - Contains all manifests for local development and deployment
- `/k8s` - Contains all manifests for remote Kubernetes deployment

## Technology Stack

- **Backend**: TypeScript + Express.js
- **Runtime**: Node.js 18 Alpine
- **Containerization**: Docker
- **Orchestration**: Kubernetes
- **Security**: Helmet, CORS

## API Endpoints

- `GET /` - Health check endpoint
- `GET /health` - Database connection status check

## Local Development

### Prerequisites

- Node.js 18+
- Docker Desktop
- Kubernetes (Minikube or Docker Desktop Kubernetes)

### Setup and Run

1. **Install dependencies**

   ```bash
   cd minikube
   npm install
   ```

2. **Run in development mode**

   ```bash
   npm run dev
   ```

3. **Build TypeScript**

   ```bash
   npm run build
   ```

4. **Test API endpoints**
   ```bash
   curl http://localhost:8000/
   curl http://localhost:8000/health
   ```

## Docker Deployment

### Build Docker Image

```bash
cd minikube
docker build -t my-app:latest .
```

### Run Container

```bash
docker run -p 8000:8000 my-app:latest
```

## Kubernetes Deployment

### Prerequisites

Install Minikube: https://minikube.sigs.k8s.io/docs/start/

### Local Kubernetes (Minikube)

1. **Start Minikube**

   ```bash
   minikube start
   ```

2. **Build and deploy**

   ```bash
   eval $(minikube docker-env)
   docker build -t my-app:latest .
   kubectl apply -f deployment.yaml
   kubectl apply -f service.yaml
   ```

3. **Check deployment status**
   ```bash
   kubectl get pods
   kubectl get services
   ```

### Remote Kubernetes

1. **Configure kubectl**

   ```bash
   export KUBECONFIG=kubeconfig.yaml
   # or
   kubectl --kubeconfig=kubeconfig.yaml <command>
   ```

2. **Deploy to remote cluster**
   ```bash
   kubectl apply -f k8s/deployment_api.yaml
   kubectl apply -f k8s/service_api.yaml
   kubectl apply -f k8s/ingress_class.yaml
   kubectl apply -f k8s/ingress_nginx.yaml
   ```

## Useful kubectl Commands

```bash
# List all nodes
kubectl get nodes

# List all pods
kubectl get pods

# List all services
kubectl get services

# Get pod logs
kubectl logs <pod-name>

# Describe deployment
kubectl describe deployment my-app

# Port forward for testing
kubectl port-forward service/my-app 8000:8000
```

## Helm (Optional)

Install Helm: https://helm.sh/docs/intro/install/

## Features

- **TypeScript**: Full type safety and modern JavaScript features
- **Express.js**: Fast, unopinionated web framework
- **Health Checks**: Database connection simulation with status monitoring
- **Security**: Helmet middleware for security headers
- **CORS**: Cross-origin resource sharing enabled
- **Logging**: Comprehensive request and application logging
- **Container Ready**: Optimized Docker image with multi-stage build

eScript Express.js while s deployment structure.
