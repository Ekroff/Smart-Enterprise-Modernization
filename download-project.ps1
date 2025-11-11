# Download Smart Enterprise Modernization Platform from GitHub
Write-Host "=== Downloading Smart Enterprise Modernization Platform ==="

# Create a directory for the project
$projectDir = "Smart-Enterprise-Modernization-Download"
New-Item -ItemType Directory -Path $projectDir -Force | Out-Null
Set-Location $projectDir

Write-Host "Created directory: $projectDir"

# Download the project as ZIP
$zipUrl = "https://github.com/Ekroff/Smart-Enterprise-Modernization/archive/refs/heads/main.zip"
$zipFile = "project.zip"

Write-Host "Downloading project from GitHub..."
Invoke-WebRequest -Uri $zipUrl -OutFile $zipFile

Write-Host "Download complete. Extracting files..."

# Extract the ZIP file
Expand-Archive -Path $zipFile -DestinationPath . -Force

# Clean up the ZIP file
Remove-Item $zipFile

# Move files from the subdirectory to the current directory
$subDir = Get-ChildItem -Directory | Where-Object { $_.Name -like "Smart-Enterprise-Modernization-*" }
if ($subDir) {
    Get-ChildItem -Path $subDir.FullName | ForEach-Object {
        Move-Item -Path $_.FullName -Destination . -Force
    }
    Remove-Item -Path $subDir.FullName -Recurse -Force
}

Write-Host "Project downloaded and extracted successfully!"
Write-Host ""
Write-Host "Project location: $(Get-Location)"
Write-Host ""
Write-Host "To run the application, you will need to:"
Write-Host "1. Install Docker Desktop for Windows from https://www.docker.com/products/docker-desktop"
Write-Host "2. After installation, restart your computer"
Write-Host "3. Run the setup script: ./setup.sh or docker-compose up --build"
Write-Host ""
Write-Host "The project includes:"
Write-Host "- Backend API with AI Code Seam Analyzer"
Write-Host "- Frontend Dashboard with React/Tailwind"
Write-Host "- NGINX Proxy with dynamic routing"
Write-Host "- ETL Service for data synchronization"
Write-Host "- Database configurations for MySQL and PostgreSQL"