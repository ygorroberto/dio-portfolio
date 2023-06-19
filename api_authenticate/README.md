<p align="center"><a href="https://laravel.com" target="_blank"><img src="https://raw.githubusercontent.com/laravel/art/master/logo-lockup/5%20SVG/2%20CMYK/1%20Full%20Color/laravel-logolockup-cmyk-red.svg" width="400" alt="Laravel Logo"></a></p>

<p align="center">
<a href="https://github.com/laravel/framework/actions"><img src="https://github.com/laravel/framework/workflows/tests/badge.svg" alt="Build Status"></a>
<a href="https://packagist.org/packages/laravel/framework"><img src="https://img.shields.io/packagist/dt/laravel/framework" alt="Total Downloads"></a>
<a href="https://packagist.org/packages/laravel/framework"><img src="https://img.shields.io/packagist/v/laravel/framework" alt="Latest Stable Version"></a>
<a href="https://packagist.org/packages/laravel/framework"><img src="https://img.shields.io/packagist/l/laravel/framework" alt="License"></a>
</p>

## Sobre o sistema

API de autenticação para o sistema front-end de testes para exame de admissão a empresa Astrus Digital.

## Considerações:

- Na autenticação da API, não consegui enviar o Usuário ao sistema front-end

## Funcionamento

- Executar a criação do BD para posteriormente executar o comando: **php artisan migrate** onde todas as tabelas serão criadas
-  Executar o comando **php artisan serve --port=8001** pois o arquivo **LoginController** do sistema de front-end, linha 58, possui a porta informada manualmente

**JSON para inserir um usuário via Postman:**
>   {
    "name": "teste",
    "email": "teste@teste.com",
    "password": "teste123"
    }

**Rotas**

- localhost:8001/api/signup
- localhost:8001/api/login
- localhost:8001/api/logout
- localhost:8001/api/user-profile
