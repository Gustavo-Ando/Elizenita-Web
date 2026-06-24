#!/bin/bash


curl -s -X POST -H "Content-Type: application/json" -d '{"nome": "Zeca", "tipo": "cachorro", "preco": 17, "tamanho": "grande", "cor_primaria": "branco", "descricao": "Zeeeecaaaa"}' localhost:3000/produtos/ | jq

curl -s -X POST -H "Content-Type: application/json" -d '{"nome": "Elisa", "tipo": "lhama", "preco": 17.01, "tamanho": "médio", "cor_primaria": "branco", "descricao": "Tadinha"}' localhost:3000/produtos/ | jq


# curl -s -X POST -H "Content-Type: application/json" -d '{"nome": "Diva Guaraná", "telefone": "(16) 99991-1300", "email": "diva@guarana.com", "cidade": "Antártica", "endereco": "Rua dos refrigerantes, 800", "complemento": "Andar do amor", "cep": "14110-000", "tipo": "produto", "id_produto": 1}' localhost:3000/pessoas/ | jq

#curl -s -X GET "localhost:3000/produtos/" | jq



