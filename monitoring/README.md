# Monitoring — Prometheus + Grafana

## Déployer

kubectl apply -f monitoring/prometheus/deployment.yaml
kubectl apply -f monitoring/grafana/deployment.yaml

## Accéder à Prometheus

kubectl port-forward svc/prometheus -n taskapp 9090:9090

Ouvrir http://localhost:9090

## Accéder à Grafana

kubectl port-forward svc/grafana -n taskapp 3000:3000

Ouvrir http://localhost:3000 — admin / admin

## Requêtes utiles

- rate(http_requests_total[5m]) — requêtes/s
- rate(http_requests_total{status=~"5.."}[5m]) — taux d'erreur
- process_resident_memory_bytes — RAM
- process_cpu_seconds_total — CPU