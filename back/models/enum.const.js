import {DataTypes} from "sequelize"

// export const ENUM_TIPO = DataTypes.ENUM('cachorro', 'coelho', 'dinossauro', 'elefante', 'galinha', 'gato', 'girafa', 'lhama', 'polvo', 'raposa', 'unicórnio', 'urso')
export const ENUM_TIPO = DataTypes.ENUM('cavalo', 'galinha', 'gato', 'girafa', 'lhama', 'pato', 'rinoceronte', 'tartaruga', 'tigre', 'unicórnio')
export const ENUM_COR = DataTypes.ENUM('preto', 'cinza', 'branco', 'vermelho', 'laranja', 'amarelo', 'verde', 'azul', 'indigo', 'violeta', 'rosa')
export const ENUM_TAMANHO = DataTypes.ENUM('pequeno', 'médio', 'grande')
export const ENUM_STATUS_PEDIDO = DataTypes.ENUM('novo', 'pago', 'enviado', 'recebido')
export const ENUM_STATUS_PRODUTO = DataTypes.ENUM('venda', 'reservado', 'pago', 'enviado', 'recebido')
