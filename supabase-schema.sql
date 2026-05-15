-- =============================================
-- OBJETO PERDIDO — Schema completo
-- Pegar en Supabase > SQL Editor > New query
-- =============================================

-- 1. USUARIOS
create table if not exists usuarios (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  nombre text,
  telefono text,
  ciudad text,
  verificado boolean default false,
  created_at timestamp with time zone default now()
);

-- 2. REPORTES DE PÉRDIDA
create table if not exists reportes_perdida (
  id uuid primary key default gen_random_uuid(),
  email_contacto text not null,
  nombre_contacto text not null,
  categoria text not null,
  descripcion_publica text not null,
  ciudad text not null,
  lugar_detalle text,
  fecha_perdida date,
  recompensa_mxn numeric default 0,
  fotos text[],
  estado text default 'activo' check (estado in ('activo','match','cerrado')),
  numero_caso text unique,
  created_at timestamp with time zone default now()
);

-- 3. VERIFICACIÓN SECRETA (separada por seguridad)
create table if not exists verificacion_secreta (
  id uuid primary key default gen_random_uuid(),
  reporte_perdida_id uuid references reportes_perdida(id) on delete cascade,
  pregunta_1 text not null,
  respuesta_1 text not null,
  pregunta_2 text,
  respuesta_2 text,
  pregunta_3 text,
  respuesta_3 text,
  created_at timestamp with time zone default now()
);

-- 4. REPORTES DE HALLAZGO
create table if not exists reportes_hallazgo (
  id uuid primary key default gen_random_uuid(),
  email_contacto text not null,
  nombre_contacto text not null,
  categoria text not null,
  descripcion text not null,
  ciudad text not null,
  lugar_detalle text,
  fecha_hallazgo date,
  fotos text[],
  estado text default 'activo' check (estado in ('activo','match','cerrado')),
  created_at timestamp with time zone default now()
);

-- 5. MATCHES
create table if not exists matches (
  id uuid primary key default gen_random_uuid(),
  reporte_perdida_id uuid references reportes_perdida(id),
  reporte_hallazgo_id uuid references reportes_hallazgo(id),
  score_similitud numeric default 0,
  verificacion_pasada boolean default false,
  estado text default 'pendiente' check (estado in ('pendiente','confirmado','rechazado')),
  metodo_entrega text check (metodo_entrega in ('envio','cita')),
  notas text,
  created_at timestamp with time zone default now()
);

-- 6. NÚMERO DE CASO automático
create or replace function generar_numero_caso()
returns trigger as $$
begin
  new.numero_caso := 'OP-' || to_char(now(), 'YYYY') || '-' || lpad(nextval('caso_seq')::text, 5, '0');
  return new;
end;
$$ language plpgsql;

create sequence if not exists caso_seq start 1;

create trigger trigger_numero_caso
  before insert on reportes_perdida
  for each row execute function generar_numero_caso();

-- 7. ROW LEVEL SECURITY — verificacion_secreta solo accesible por el sistema
alter table verificacion_secreta enable row level security;
create policy "Solo sistema puede leer verificacion"
  on verificacion_secreta for select
  using (false);

create policy "Solo sistema puede insertar verificacion"
  on verificacion_secreta for insert
  with check (true);

-- 8. Acceso público a reportes (para que funcione sin login)
alter table reportes_perdida enable row level security;
create policy "Cualquiera puede insertar reporte de perdida"
  on reportes_perdida for insert with check (true);
create policy "Cualquiera puede ver reportes activos"
  on reportes_perdida for select using (estado = 'activo');

alter table reportes_hallazgo enable row level security;
create policy "Cualquiera puede insertar reporte de hallazgo"
  on reportes_hallazgo for insert with check (true);
create policy "Cualquiera puede ver reportes de hallazgo"
  on reportes_hallazgo for select using (true);

alter table matches enable row level security;
create policy "Cualquiera puede ver matches"
  on matches for select using (true);

-- Listo!
select 'Schema creado correctamente ✓' as resultado;
