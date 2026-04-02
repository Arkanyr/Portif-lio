# Portfólio

Projeto de portfólio estático com HTML, CSS e JavaScript.

## Publicação no GitHub Pages

Este repositório já contém a configuração de exportação para GitHub Pages em `.github/workflows/deploy.yml`.

### Passos para publicar

1. Instale o Git localmente.
2. Abra o terminal na pasta do projeto.
3. Execute:

```powershell
git init
git add .
git commit -m "Initial portfolio commit"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/SEU_REPOSITORIO.git
git push -u origin main
```

4. No GitHub, habilite GitHub Pages nas configurações do repositório (branch `main`, pasta `/`).

Após o push, o workflow `.github/workflows/deploy.yml` fará o deploy automaticamente.
