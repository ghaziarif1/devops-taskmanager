# ArgoCD — Installation & utilisation

## 1. Installer ArgoCD sur le cluster

```bash
kubectl create namespace argocd
kubectl apply -n argocd -f https://raw.githubusercontent.com/argoproj/argo-cd/stable/manifests/install.yaml