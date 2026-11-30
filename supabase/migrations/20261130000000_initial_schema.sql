create table categories (
  id            uuid primary key default gen_random_uuid(),
  name          text not null,
  display_order int default 0,
  created_at    timestamptz default now()
);

create table menu_items (
  id            uuid primary key default gen_random_uuid(),
  category_id   uuid references categories(id) on delete set null,
  name          text not null,
  description   text,
  price         int,
  image_url     text,
  is_available  boolean default true,
  flavor_tags   text[] default '{}',
  created_at    timestamptz default now(),
  updated_at    timestamptz default now()
);

create table gallery_images (
  id            uuid primary key default gen_random_uuid(),
  image_url     text not null,
  display_order int default 0,
  created_at    timestamptz default now()
);

create table cafe_info (
  key   text primary key,
  value text
);

-- updated_at 자동 갱신 트리거
create or replace function update_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger menu_items_updated_at
  before update on menu_items
  for each row execute function update_updated_at();

-- RLS 활성화
alter table categories enable row level security;
alter table menu_items enable row level security;
alter table gallery_images enable row level security;
alter table cafe_info enable row level security;

-- 공개 읽기 허용
create policy "public read categories" on categories for select using (true);
create policy "public read menu_items" on menu_items for select using (true);
create policy "public read gallery_images" on gallery_images for select using (true);
create policy "public read cafe_info" on cafe_info for select using (true);

-- 인증된 사용자만 쓰기 허용
create policy "auth write categories" on categories for all using (auth.role() = 'authenticated');
create policy "auth write menu_items" on menu_items for all using (auth.role() = 'authenticated');
create policy "auth write gallery_images" on gallery_images for all using (auth.role() = 'authenticated');
create policy "auth write cafe_info" on cafe_info for all using (auth.role() = 'authenticated');

-- Storage 버킷 (Supabase 대시보드에서 수동으로 생성 필요)
-- bucket: menu-images (public)
-- bucket: gallery (public)
