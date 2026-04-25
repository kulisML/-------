import { motion } from "framer-motion";
import { ArrowLeft, LocateFixed, Minus, Plus, Search } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { VenueMapScene } from "../components/venue/VenueMapScene";
import { getVenueZones } from "../lib/api";
import { openRoute } from "../lib/intents";
import type { VenueZone } from "../lib/types";

const categories: Array<{ id: VenueZone["category"]; label: string }> = [
  { id: "service", label: "сервисы" },
  { id: "work", label: "работа" },
  { id: "stage", label: "сцена" },
  { id: "food", label: "еда" },
  { id: "rest", label: "отдых" }
];

const fallbackZones: VenueZone[] = [
  { id: "registration", name: "Registration Desk", category: "service", color: "#b4dcea", position: [2.6, 0.18, -1.1], size: [1.2, 0.16, 0.55], description: "Быстрая выдача бейджей и проверка заявок у главного входа.", capacity: "4 потока", hours: "09:00-11:00" },
  { id: "stage", name: "Main Stage", category: "stage", color: "#b09fcb", position: [0.2, 0.2, 0], size: [1.9, 0.18, 1.1], description: "Открытие, питчи, финальная защита и объявления.", capacity: "160 мест", hours: "10:30-19:00" },
  { id: "team-a", name: "Team Zone A", category: "work", color: "#67d4ff", position: [-1.75, 0.18, 0.35], size: [1.45, 0.16, 0.9], description: "Рабочая зона команд с быстрым доступом к менторам.", capacity: "12 команд", hours: "11:00-18:00" }
];

export function VenueMapPage() {
  const [zones, setZones] = useState<VenueZone[]>(fallbackZones);
  const [selectedZone, setSelectedZone] = useState<VenueZone | null>(fallbackZones[0]);
  const [hoveredZone, setHoveredZone] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [activeCategories, setActiveCategories] = useState(new Set(categories.map((category) => category.id)));
  const [routeEnabled, setRouteEnabled] = useState(false);
  const [zoom, setZoom] = useState(74);

  useEffect(() => {
    getVenueZones()
      .then((data) => {
        setZones(data);
        setSelectedZone(data[0] ?? null);
      })
      .catch(() => {
        setZones(fallbackZones);
        setSelectedZone(fallbackZones[0]);
      });
  }, []);

  const filteredZones = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return zones.filter((zone) => activeCategories.has(zone.category) && zone.name.toLowerCase().includes(normalized));
  }, [activeCategories, query, zones]);

  function toggleCategory(category: VenueZone["category"]) {
    const next = new Set(activeCategories);
    if (next.has(category)) next.delete(category);
    else next.add(category);
    setActiveCategories(next.size ? next : new Set(categories.map((item) => item.id)));
  }

  function routeToZone(zone: VenueZone) {
    setSelectedZone(zone);
    setRouteEnabled(true);
  }

  return (
    <main className="page-shell map-page">
      <a className="back-link" href="#"><ArrowLeft /> На главную</a>
      <section className="map-toolbar">
        <div>
          <p className="eyebrow">venue intelligence</p>
          <h1>Карта площадки КОД+ 2027</h1>
        </div>
        <div className="searchbar map-search">
          <Search />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Найти зону..." />
        </div>
      </section>
      <div className="filter-row">
        {categories.map((category) => (
          <button className={activeCategories.has(category.id) ? "active" : ""} key={category.id} onClick={() => toggleCategory(category.id)} type="button">
            {category.label}
          </button>
        ))}
      </div>
      <section className="map-layout">
        <div className="map-canvas">
          <VenueMapScene
            selectedZone={selectedZone}
            hoveredZone={hoveredZone}
            visibleCategories={activeCategories}
            routeEnabled={routeEnabled}
            zoom={zoom}
            onHover={setHoveredZone}
            onSelect={routeToZone}
          />
        </div>
        <motion.aside className="detail-panel" key={selectedZone?.id ?? "empty"} initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }}>
          {selectedZone ? (
            <>
              <small>выбрана зона</small>
              <h2>{selectedZone.name}</h2>
              <p>{selectedZone.description}</p>
              <div className="detail-grid">
                <span><b>Вместимость</b>{selectedZone.capacity}</span>
                <span><b>Время</b>{selectedZone.hours}</span>
              </div>
              <button className="button primary wide" type="button" onClick={() => routeToZone(selectedZone)}><LocateFixed /> Построить маршрут</button>
              <button className="button ghost wide" type="button" onClick={() => openRoute("register")}>Пойти на регистрацию</button>
            </>
          ) : <p>Выбери зону на карте.</p>}
          <div className="zoom-controls">
            <button type="button" onClick={() => setZoom((value) => Math.max(56, value - 6))}><Minus /> Zoom out</button>
            <button type="button" onClick={() => setZoom((value) => Math.min(96, value + 6))}><Plus /> Zoom in</button>
          </div>
        </motion.aside>
      </section>
      <section className="map-bottom">
        <div className="legend">
          {categories.map((category) => <span key={category.id}>{category.label}</span>)}
        </div>
        <div className="zone-strip">
          {filteredZones.map((zone) => <button key={zone.id} onClick={() => routeToZone(zone)}>{zone.name}</button>)}
        </div>
      </section>
    </main>
  );
}
