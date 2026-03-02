param (
    [string]$Desc = "Project update"
)
git remote add origin https://github.com/hochenri/typescript-course-exercises.git
git add .
git commit -m $Desc
git push -u origin main