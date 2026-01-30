$headers = @{ Authorization = "Bearer $env:HF_TOKEN" }
$body = '{"inputs": "Reliance Industries Limited"}'
$urls = @(
    "https://router.huggingface.co/models/dslim/bert-base-NER",
    "https://router.huggingface.co/hf-inference/models/dslim/bert-base-NER",
    "https://router.huggingface.co/v1/models/dslim/bert-base-NER",
    "https://api-inference.huggingface.co/models/dslim/bert-base-NER",
    "https://router.huggingface.co/dslim/bert-base-NER"
)

foreach ($url in $urls) {
    Write-Host "Testing: $url"
    try {
        $response = Invoke-RestMethod -Method Post -Uri $url -Headers $headers -ContentType "application/json" -Body $body -ErrorAction Stop
        Write-Host "SUCCESS: $url"
        $response | ConvertTo-Json -Depth 2
    } catch {
        Write-Host "FAILED: $url"
        Write-Host $_.Exception.Message
        if ($_.Exception.Response) {
             $reader = New-Object System.IO.StreamReader($_.Exception.Response.GetResponseStream())
             $respBody = $reader.ReadToEnd()
             Write-Host "Response Body: $respBody"
        }
    }
    Write-Host "----------------"
}
