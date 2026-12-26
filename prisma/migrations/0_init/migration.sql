-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "public";

-- CreateEnum
CREATE TYPE "status_categoria" AS ENUM ('Ativa', 'Arquivada');

-- CreateEnum
CREATE TYPE "tipo_categoria" AS ENUM ('Receita', 'Despesa');

-- CreateTable
CREATE TABLE "aportes" (
    "id" BIGINT GENERATED ALWAYS AS IDENTITY NOT NULL,
    "valor_em_centavos" BIGINT NOT NULL,
    "data" DATE NOT NULL,
    "meta_id" BIGINT NOT NULL,

    CONSTRAINT "aportes_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "categorias" (
    "id" BIGINT GENERATED ALWAYS AS IDENTITY NOT NULL,
    "nome" TEXT NOT NULL,
    "tipo" "tipo_categoria" NOT NULL,
    "status" "status_categoria" NOT NULL DEFAULT 'Ativa',
    "usuario_id" BIGINT NOT NULL,

    CONSTRAINT "categorias_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "lancamentos" (
    "id" BIGINT GENERATED ALWAYS AS IDENTITY NOT NULL,
    "descricao" TEXT NOT NULL,
    "valor_em_centavos" BIGINT NOT NULL,
    "data" DATE NOT NULL,
    "observacao" TEXT,
    "usuario_id" BIGINT NOT NULL,
    "categoria_id" BIGINT NOT NULL,

    CONSTRAINT "lancamentos_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "metas" (
    "id" BIGINT GENERATED ALWAYS AS IDENTITY NOT NULL,
    "nome" TEXT NOT NULL,
    "valor_alvo_em_centavos" BIGINT NOT NULL,
    "prazo" DATE,
    "usuario_id" BIGINT NOT NULL,

    CONSTRAINT "metas_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "usuarios" (
    "id" BIGINT GENERATED ALWAYS AS IDENTITY NOT NULL,
    "email" TEXT NOT NULL,

    CONSTRAINT "usuarios_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
ALTER TABLE "categorias" ADD CONSTRAINT "categorias_id_usuario_unico" UNIQUE ("id", "usuario_id");

-- CreateIndex
ALTER TABLE "categorias" ADD CONSTRAINT "categorias_nome_tipo_usuario_unico" UNIQUE ("usuario_id", "tipo", "nome");

-- CreateIndex
ALTER TABLE "usuarios" ADD CONSTRAINT "usuarios_email_key" UNIQUE ("email");

-- AddForeignKey
ALTER TABLE "aportes" ADD CONSTRAINT "aportes_meta_fk" FOREIGN KEY ("meta_id") REFERENCES "metas"("id") ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "categorias" ADD CONSTRAINT "categorias_usuario_fk" FOREIGN KEY ("usuario_id") REFERENCES "usuarios"("id") ON DELETE RESTRICT ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "lancamentos" ADD CONSTRAINT "lancamentos_categoria_usuario_fk" FOREIGN KEY ("categoria_id", "usuario_id") REFERENCES "categorias"("id", "usuario_id") ON DELETE RESTRICT ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "lancamentos" ADD CONSTRAINT "lancamentos_usuario_fk" FOREIGN KEY ("usuario_id") REFERENCES "usuarios"("id") ON DELETE RESTRICT ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "metas" ADD CONSTRAINT "metas_usuario_fk" FOREIGN KEY ("usuario_id") REFERENCES "usuarios"("id") ON DELETE RESTRICT ON UPDATE NO ACTION;

-- Restrições CHECK documentadas no banco existente
ALTER TABLE "aportes" ADD CONSTRAINT "aportes_valor_nao_zero" CHECK ("valor_em_centavos" <> 0);
ALTER TABLE "categorias" ADD CONSTRAINT "categorias_nome_nao_vazio" CHECK (length(trim("nome")) > 0);
ALTER TABLE "lancamentos" ADD CONSTRAINT "lancamentos_descricao_nao_vazia" CHECK (length(trim("descricao")) > 0);
ALTER TABLE "lancamentos" ADD CONSTRAINT "lancamentos_valor_positivo" CHECK ("valor_em_centavos" > 0);
ALTER TABLE "metas" ADD CONSTRAINT "metas_nome_nao_vazio" CHECK (length(trim("nome")) > 0);
ALTER TABLE "metas" ADD CONSTRAINT "metas_valor_alvo_positivo" CHECK ("valor_alvo_em_centavos" > 0);
