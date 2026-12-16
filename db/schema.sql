CREATE TABLE IF NOT EXISTS pedidos (
  id SERIAL PRIMARY KEY,
  turno SMALLINT NOT NULL CHECK (turno IN (1, 2, 3)),
  quantidade INT NOT NULL CHECK (quantidade > 0),
  setor TEXT NOT NULL,
  email_lider TEXT NOT NULL,
  nome_lider TEXT NOT NULL,
  criado_em TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS pedidos_criado_em_idx ON pedidos (criado_em DESC);
