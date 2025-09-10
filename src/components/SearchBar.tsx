import { useEffect, useState, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import qs from "qs";
import { useSearchStore } from "../stores/searchStore";
import { useDI } from "../di/container";

type LocationSuggestion = {
  id: string;
  name: string;
};

export default function SearchBar() {
  const navigate = useNavigate();
  const location = useLocation();

  const search = useSearchStore();
  const setSearch = useSearchStore((s) => s.setSearch);
  const setResults = useSearchStore((s) => s.setResults);
  const { flightService } = useDI();

  const [fromSuggestions, setFromSuggestions] = useState<LocationSuggestion[]>([]);
  const [toSuggestions, setToSuggestions] = useState<LocationSuggestion[]>([]);
  const [fromLoading, setFromLoading] = useState(false);
  const [toLoading, setToLoading] = useState(false);
  const fromDropdownRef = useRef<HTMLUListElement>(null);
  const toDropdownRef = useRef<HTMLUListElement>(null);
  const [fromDropdownOpen, setFromDropdownOpen] = useState(false);
  const [toDropdownOpen, setToDropdownOpen] = useState(false);

  useEffect(() => {
    const params = qs.parse(location.search, { ignoreQueryPrefix: true });
    setSearch({
      type: (params.type as string) || "round",
      from: (params.from as string) || "",
      to: (params.to as string) || "",
      depart: (params.depart as string) || "",
      return: (params.return as string) || "",
      adults: (params.adults as string) || "1",
      children: (params.children as string) || "0",
      infants: (params.infants as string) || "0",
      cls: (params.cls as string) || "economy",
    });

    (async () => {
      const results = await flightService.search({
        type: (params.type as string) || "round",
        from: (params.from as string) || "",
        to: (params.to as string) || "",
        depart: (params.depart as string) || "",
        return: (params.return as string) || "",
        adults: Number(params.adults ?? "1"),
        children: Number(params.children ?? "0"),
        infants: Number(params.infants ?? "0"),
        cls: (params.cls as string) || "economy",
      });
      setResults(results);
    })();
  }, [location.search, setSearch, flightService, setResults]);

  const handleSearch = async () => {
    const query = qs.stringify(search);
    navigate(`/?${query}`);
    setResults([]);
    const results = await flightService.search({
      ...search,
      adults: Number(search.adults),
      children: Number(search.children),
      infants: Number(search.infants),
    });
    setResults(results);
  };

  async function fetchSuggestions(
    query: string,
    setter: React.Dispatch<React.SetStateAction<LocationSuggestion[]>>,
    loadingSetter: React.Dispatch<React.SetStateAction<boolean>>
  ) {
    if (!query) return setter([]);
    loadingSetter(true);
    try {
      const res = await fetch(
        `http://localhost:3001/api/flights/locations?q=${encodeURIComponent(query)}`
      );
      const data = await res.json();
      setter(
        (data.locations || []).map((loc: any) => ({
          id: loc.kgmid || loc.airport_code || loc.full_name,
          name: loc.full_name || loc.short_name || loc.airport_code,
        }))
      );
    } catch (e) {
      setter([]);
    }
    loadingSetter(false);
  }

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        fromDropdownRef.current &&
        !fromDropdownRef.current.contains(event.target as Node)
      ) {
        setFromDropdownOpen(false);
      }
      if (
        toDropdownRef.current &&
        !toDropdownRef.current.contains(event.target as Node)
      ) {
        setToDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="searchbar">
      <div className="trip-type">
        <button
          className={search.type === "round" ? "active" : ""}
          onClick={() => setSearch({ type: "round" })}
        >
          Round-trip
        </button>
        <button
          className={search.type === "oneway" ? "active" : ""}
          onClick={() => setSearch({ type: "oneway" })}
        >
          One way
        </button>
      </div>

      <div className="inputs">
        <input
          type="text"
          value={search.from}
          onChange={(e) => {
            setSearch({ from: e.target.value });
            fetchSuggestions(e.target.value, setFromSuggestions, setFromLoading);
            setFromDropdownOpen(true);
          }}
          placeholder="From"
          autoComplete="off"
        />
        {fromLoading && fromDropdownOpen && <div className="dropdown">Loading…</div>}
        {fromDropdownOpen && fromSuggestions.length > 0 && (
          <ul className="dropdown" ref={fromDropdownRef}>
            {fromSuggestions.slice(0, 10).map((s: LocationSuggestion) => (
              <li key={s.id} onClick={() => { setSearch({ from: s.name }); setFromDropdownOpen(false); }}>
                {s.name}
              </li>
            ))}
          </ul>
        )}
        <input
          type="text"
          value={search.to}
          onChange={(e) => {
            setSearch({ to: e.target.value });
            fetchSuggestions(e.target.value, setToSuggestions, setToLoading);
            setToDropdownOpen(true);
          }}
          placeholder="To"
          autoComplete="off"
        />
        {toLoading && toDropdownOpen && <div className="dropdown">Loading…</div>}
        {toDropdownOpen && toSuggestions.length > 0 && (
          <ul className="dropdown" ref={toDropdownRef}>
            {toSuggestions.slice(0, 10).map((s: LocationSuggestion) => (
              <li key={s.id} onClick={() => { setSearch({ to: s.name }); setToDropdownOpen(false); }}>
                {s.name}
              </li>
            ))}
          </ul>
        )}
        <input
          type="date"
          value={search.depart}
          onChange={(e) => setSearch({ depart: e.target.value })}
        />
        {search.type === "round" && (
          <input
            type="date"
            value={search.return}
            onChange={(e) => setSearch({ return: e.target.value })}
          />
        )}
        <select
          value={search.adults}
          onChange={(e) => setSearch({ adults: e.target.value })}
        >
          <option value="1">1 Adult</option>
          <option value="2">2 Adults</option>
          <option value="3">3 Adults</option>
          <option value="4">4 Adults</option>
          <option value="5">5 Adults</option>
        </select>
        <select
          value={search.children}
          onChange={(e) => setSearch({ children: e.target.value })}
        >
          <option value="0">0 Children</option>
          <option value="1">1 Child</option>
          <option value="2">2 Children</option>
          <option value="3">3 Children</option>
          <option value="4">4 Children</option>
          <option value="5">5 Children</option>
        </select>
        <select
          value={search.infants}
          onChange={(e) => setSearch({ infants: e.target.value })}
        >
          <option value="0">0 Infants</option>
          <option value="1">1 Infant</option>
          <option value="2">2 Infants</option>
          <option value="3">3 Infants</option>
        </select>
        <select
          value={search.cls}
          onChange={(e) => setSearch({ cls: e.target.value })}
        >
          <option value="economy">Economy</option>
          <option value="business">Business</option>
          <option value="first">First</option>
        </select>
        <button className="search-btn" onClick={handleSearch}>
          Search
        </button>
      </div>
    </div>
  );
}
