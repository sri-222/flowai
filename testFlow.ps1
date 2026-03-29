$server = Start-Process -FilePath node -ArgumentList 'server.js' -WorkingDirectory 'C:\flowAI\backend' -PassThru
Start-Sleep -Seconds 1
try {
  Invoke-RestMethod -Method Post -Uri 'http://localhost:4000/api/workflow/start' -ContentType 'application/json' -Body '{"task":"Generate a project summary from input text and create an email report."}' | ConvertTo-Json
} finally {
  Stop-Process -Id $server.Id -Force
}
