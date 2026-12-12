import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import "./gallery.css";

const paths = {
  expand: "M4 10V4h6m4 0h6v6M4 14v6h6m4 0h6v-6",
  close: "M5 5l14 14M5 19 19 5",
  next: "M4 12h16m-7-7 7 7-7 7",
  previous: "M20 12H4m7-7-7 7 7 7",
  zoom: "M16 16l5 5M8 11h6m-3-3v6M19 11a8 8 0 1 1-16 0 8 8 0 1 1 16 0",
  fit: "M4 10h6V4m4 0v6h6M4 14h6v6m4 0v-6h6",
};

function Glyph({ name }) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none"
    stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7">
    <path d={paths[name]} />
  </svg>;
}

const src = (view) => "/projects/" + view.image + ".jpg";

function Viewer({ project, index, move, onDismiss }) {
  const dialog = useRef(null);
  const start = useRef(null);
  const drag = useRef(null);
  const [zoom, setZoom] = useState(false);
  const view = project.screens[index];

  useEffect(() => {
    const node = dialog.current;
    const trigger = document.activeElement;
    node.showModal();
    node.querySelector("[aria-label='Close gallery']").focus({ preventScroll: true });
    return () => {
      node.close();
      trigger?.focus({ preventScroll: true });
    };
  }, []);

  function change(dir) {
    setZoom(false);
    move(dir);
  }

  return createPortal(
    <dialog className="viewer" ref={dialog} aria-labelledby="viewer-heading"
      onCancel={onDismiss}
      onClick={(event) => { if (event.target === dialog.current) onDismiss(); }}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          change(event.key === "ArrowLeft" ? -1 : 1);
        }
      }}>
      <div className="viewer-inner">
        <div className="viewer-head">
          <h2 id="viewer-heading">{project.title}</h2>
          <button type="button" aria-label={zoom ? "Fit screenshot" : "Zoom in"} onClick={() => setZoom(!zoom)}>
            <Glyph name={zoom ? "fit" : "zoom"} />
          </button>
          <button type="button" aria-label="Close gallery" onClick={onDismiss}><Glyph name="close" /></button>
        </div>
        <div key={view.image + zoom} className={"viewer-canvas" + (zoom ? " magnified" : "")}
          onPointerDown={(event) => {
            if (!zoom || event.pointerType !== "mouse" || event.button !== 0) return;
            const el = event.currentTarget;
            el.setPointerCapture(event.pointerId);
            drag.current = [event.clientX + el.scrollLeft, event.clientY + el.scrollTop];
          }}
          onPointerMove={(event) => {
            if (!drag.current || !event.currentTarget.hasPointerCapture(event.pointerId)) return;
            event.currentTarget.scrollTo(drag.current[0] - event.clientX, drag.current[1] - event.clientY);
          }}
          onLostPointerCapture={() => { drag.current = null; }}
          onTouchStart={(e) => { start.current = e.touches.length === 1 ? e.touches[0] : null; }}
          onTouchEnd={(e) => {
            if (zoom || !start.current) return;
            const x = start.current.clientX - e.changedTouches[0].clientX;
            const y = start.current.clientY - e.changedTouches[0].clientY;
            start.current = null;
            if (Math.abs(x) > Math.max(50, Math.abs(y))) change(Math.sign(x));
          }}>
          <img src={src(view)} alt={view.alt} draggable="false"
            data-portrait={!!view.mobile}
            onLoad={(event) => {
              if (!zoom) return;
              const image = event.currentTarget;
              const box = image.parentElement;
              // On phones, start beside the desktop app's fixed navigation.
              box.scrollLeft = !view.mobile && box.clientWidth < 720
                ? image.clientWidth * .17
                : (box.scrollWidth - box.clientWidth) / 2;
            }} />
        </div>
        <div className="viewer-controls">
          <button type="button" aria-label="Previous screenshot" onClick={() => change(-1)}><Glyph name="previous" /></button>
          <div aria-live="polite" aria-atomic="true">
            <strong>{view.title}</strong>
            <span>{index + 1} of {project.screens.length} · Sample data</span>
          </div>
          <button type="button" aria-label="Next screenshot" onClick={() => change(1)}><Glyph name="next" /></button>
        </div>
      </div>
    </dialog>, document.body,
  );
}

function PhoneGallery({ screens, index, select, enlarge }) {
  return screens.map((view, i) => {
    const offset = (i - index + screens.length) % screens.length;
    const position = offset === 0 ? "center" : offset === 1 ? "right"
      : offset === screens.length - 1 ? "left" : "back";
    return (
      <button key={view.image} type="button" className="gallery-phone"
        data-position={position} disabled={position === "back"}
        aria-hidden={position === "back"}
        aria-label={(i === index ? "Enlarge " : "Show ") + view.title}
        onClick={() => i === index ? enlarge() : select(i)}>
        <img src={src(view)} loading="lazy" alt={view.alt} width="414" height="896" />
      </button>
    );
  });
}

export function Gallery({ project, visible }) {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const { screens } = project;
  const active = screens[index];
  const phonesOnly = screens.every(view => view.mobile);
  const phone = screens.find(view => view.mobile);
  const desktop = active.mobile ? screens[0] : active;

  function move(dir) {
    setIndex(value => (value + screens.length + dir) % screens.length);
  }

  return (
    <div className={"feature gallery " + project.id + (visible ? " ready" : "")}
      role="tabpanel" id={"panel-" + project.id} aria-labelledby={"tab-" + project.id}>
      <div className="exhibit">
        <div className="showcase" data-mobile={!!active.mobile}>
          <div className="ripple" aria-hidden="true" />
          {phonesOnly ? (
            <PhoneGallery screens={screens} index={index} select={setIndex} enlarge={() => setOpen(true)} />
          ) : (
            <>
              <button type="button" className="desktop-capture" tabIndex={active.mobile ? -1 : 0}
                aria-hidden={!!active.mobile}
                aria-label={"Enlarge " + desktop.title} onClick={() => !active.mobile && setOpen(true)}>
                {screens.filter(view => !view.mobile).map(view => (
                  <img key={view.image} src={src(view)} loading="lazy" alt={view.alt}
                    aria-hidden={view !== desktop} width="1440" height="961" />
                ))}
              </button>
              <button type="button" className="phone-capture"
                aria-label={"Enlarge " + phone.title} onClick={() => { setIndex(screens.indexOf(phone)); setOpen(true); }}>
                <img src={src(phone)} loading="lazy" alt={phone.alt} width="382" height="845" />
              </button>
            </>
          )}
          <button className="expand-shot" type="button" aria-label="Open screenshot gallery" onClick={() => setOpen(true)}>
            <Glyph name="expand" />
          </button>
          <small>Sample data</small>
        </div>
        <div className="shot-picker" role="group" aria-label="Choose a screenshot">
          {screens.map((view, i) => (
            <button key={view.image} type="button" onClick={() => setIndex(i)}
              aria-pressed={i === index}>
              <img loading="lazy" alt="" src={src(view)} />
              {view.label}
            </button>
          ))}
        </div>
      </div>
      <div className="project-copy">
        <p className="meta">{project.category} <span>/</span> {project.format}</p>
        <h3>{project.title}</h3>
        <p>{project.summary}</p>
        <div aria-live="polite" aria-atomic="true" className="shot-story">
          {screens.map(view => (
            <div key={view.image} aria-hidden={view !== active}>
              <h4>{view.title}</h4>
              <p>{view.caption}</p>
            </div>
          ))}
        </div>
        <button type="button" className="view-gallery" onClick={() => setOpen(true)}>
          View screenshots <Glyph name="expand" />
        </button>
      </div>
      {open && <Viewer project={project} index={index} move={move} onDismiss={() => setOpen(false)} />}
    </div>
  );
}
