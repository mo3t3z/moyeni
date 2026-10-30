/* @ds-bundle: {"format":4,"namespace":"Moyeni","components":[{"name":"Button"},{"name":"SegmentedControl"},{"name":"GradeField"},{"name":"SubjectRow"},{"name":"AverageCard"},{"name":"FeatureTile"},{"name":"TabBar"},{"name":"Switch"},{"name":"Icon"}]} */
(function () {
  var React = window.React;
  var h = React.createElement;

  function cx() {
    return Array.prototype.filter.call(arguments, Boolean).join(" ");
  }

  // 24px grid, 2px stroke, round caps. Inner SVG markup per icon.
  var ICONS = {
    home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
    book: '<path d="M4 5.5C6.5 4 9.5 4 12 5.5 14.5 4 17.5 4 20 5.5V19c-2.5-1.5-5.5-1.5-8 0-2.5-1.5-5.5-1.5-8 0z"/><path d="M12 5.5V19"/>',
    calculator: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8.5 7h7v3h-7z"/><path d="M8.5 14h.01M12 14h.01M15.5 14h.01M8.5 17.5h.01M12 17.5h.01M15.5 17.5h.01"/>',
    chart: '<path d="M5 20v-7M10 20V8M15 20v-5M20 20V4"/>',
    settings: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',
    more: '<path d="M5 12h.01M12 12h.01M19 12h.01"/>',
    chevron: '<path d="m9 6 6 6-6 6"/>',
    back: '<path d="m15 6-6 6 6 6"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    "arrow-up": '<path d="M12 19V5M6 11l6-6 6 6"/>',
    sigma: '<path d="M17 5H7l6 7-6 7h10"/>',
    atom: '<circle cx="12" cy="12" r="1.5"/><ellipse cx="12" cy="12" rx="9" ry="3.6"/><ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(120 12 12)"/>',
    letters: '<text x="12" y="16.5" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor" stroke="none" font-family="inherit">Aa</text>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><ellipse cx="12" cy="12" rx="4" ry="9"/>',
    map: '<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>'
  };

  function Icon(props) {
    var size = props.size || 24;
    return h("svg", {
      className: cx("mo-icon", props.flip && "mo-icon--flip", props.className),
      width: size,
      height: size,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: 2,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": props.label ? undefined : true,
      role: props.label ? "img" : undefined,
      "aria-label": props.label,
      dangerouslySetInnerHTML: { __html: ICONS[props.name] || "" }
    });
  }

  function Button(props) {
    var variant = props.variant || "primary";
    return h(
      "button",
      {
        type: props.type || "button",
        className: cx("mo-btn", "mo-btn--" + variant, props.size === "lg" && "mo-btn--lg", props.block && "mo-btn--block"),
        disabled: props.disabled,
        onClick: props.onClick
      },
      h("span", null, props.children),
      props.icon ? h(Icon, { name: props.icon, size: 20 }) : null
    );
  }

  function SegmentedControl(props) {
    var options = props.options || [];
    var initial = props.value !== undefined ? props.value : options[0] && options[0].value;
    var state = React.useState(initial);
    var value = props.value !== undefined ? props.value : state[0];
    function select(v) {
      if (props.value === undefined) state[1](v);
      if (props.onChange) props.onChange(v);
    }
    function onKeyDown(e, i) {
      var rtl = getComputedStyle(e.currentTarget).direction === "rtl";
      var step = 0;
      if (e.key === "ArrowRight") step = rtl ? -1 : 1;
      if (e.key === "ArrowLeft") step = rtl ? 1 : -1;
      if (!step) return;
      e.preventDefault();
      var next = options[(i + step + options.length) % options.length];
      select(next.value);
      var buttons = e.currentTarget.parentNode.querySelectorAll("button");
      buttons[(i + step + options.length) % options.length].focus();
    }
    return h(
      "div",
      { className: "mo-seg", role: "radiogroup", "aria-label": props.ariaLabel },
      options.map(function (o, i) {
        var on = o.value === value;
        return h(
          "button",
          {
            key: o.value,
            type: "button",
            role: "radio",
            "aria-checked": on,
            tabIndex: on ? 0 : -1,
            className: cx("mo-seg__opt", on && "is-on"),
            onClick: function () { select(o.value); },
            onKeyDown: function (e) { onKeyDown(e, i); }
          },
          o.label
        );
      })
    );
  }

  var GRADE_RE = /^\d+([.,]\d+)?$/;

  function GradeField(props) {
    var id = React.useId();
    var max = props.max || 20;
    var state = React.useState(props.defaultValue || "");
    var value = props.value !== undefined ? props.value : state[0];
    var text = String(value).trim();
    var n = Number(text.replace(",", "."));
    var invalid = props.invalid !== undefined ? props.invalid : text !== "" && (!GRADE_RE.test(text) || n < 0 || n > max);
    function onChange(e) {
      var v = e.target.value.replace(/[^\d.,]/g, "");
      if (props.value === undefined) state[1](v);
      if (props.onChange) props.onChange(v);
    }
    return h(
      "div",
      { className: cx("mo-grade", invalid && "is-invalid") },
      h("label", { htmlFor: id, className: "mo-grade__label" },
        props.label,
        props.weight && props.weight !== 1 ? h("span", { className: "mo-grade__weight" }, "×" + props.weight) : null
      ),
      h("div", { className: "mo-grade__box" },
        h("input", {
          id: id,
          className: "mo-grade__input",
          type: "text",
          inputMode: "decimal",
          autoComplete: "off",
          maxLength: 5,
          placeholder: "—",
          value: value,
          disabled: props.disabled,
          "aria-invalid": invalid || undefined,
          onChange: onChange
        }),
        h("span", { className: "mo-grade__max" }, "/" + max)
      )
    );
  }

  function SubjectRow(props) {
    var Tag = props.onClick ? "button" : "div";
    return h(
      Tag,
      { className: "mo-subject", type: props.onClick ? "button" : undefined, onClick: props.onClick },
      h("span", { className: "mo-subject__tile", style: { background: "var(--subject-" + (props.color || "french") + ")" } },
        h(Icon, { name: props.icon || "book", size: 24 })
      ),
      h("span", { className: "mo-subject__text" },
        h("span", { className: "mo-subject__name" }, props.name),
        h("span", { className: "mo-subject__avg" },
          (props.averageLabel || "المعدل:") + " ",
          h("bdi", null, props.average == null ? "—" : props.average),
          h("span", { className: "mo-subject__max" }, " /20")
        )
      ),
      props.onClick ? h(Icon, { name: "chevron", size: 20, flip: true, className: "mo-subject__chev" }) : null
    );
  }

  function Ring(props) {
    var r = 26;
    var c = 2 * Math.PI * r;
    var p = Math.max(0, Math.min(1, props.progress || 0));
    return h("svg", { className: "mo-ring", width: 72, height: 72, viewBox: "0 0 72 72", "aria-hidden": true },
      h("circle", { className: "mo-ring__track", cx: 36, cy: 36, r: r }),
      h("circle", {
        className: "mo-ring__arc", cx: 36, cy: 36, r: r,
        strokeDasharray: c * p + " " + c,
        transform: "rotate(-90 36 36)"
      })
    );
  }

  function AverageCard(props) {
    var max = props.max || 20;
    var v = props.value;
    var shown = v == null ? "—" : Number(v).toFixed(2);
    var delta = props.delta;
    return h(
      "section",
      { className: "mo-avg" },
      h("div", { className: "mo-avg__main" },
        h("span", { className: "mo-avg__label" }, props.label || "معدلك العام"),
        h("span", { className: "mo-avg__value" },
          h("bdi", { className: cx("mo-avg__num", v != null && v < 10 && "is-low") }, shown),
          h("span", { className: "mo-avg__max" }, " /" + max)
        ),
        delta != null
          ? h("span", { className: "mo-avg__delta" },
              h("span", { className: cx("mo-avg__chip", delta < 0 && "is-down") },
                h(Icon, { name: "arrow-up", size: 16, className: delta < 0 ? "mo-icon--down" : undefined }),
                h("bdi", null, (delta > 0 ? "+" : delta < 0 ? "−" : "") + Math.abs(delta).toFixed(1))
              ),
              " ",
              props.deltaLabel || "مقارنة بالفصل الماضي"
            )
          : null
      ),
      h(Ring, { progress: v == null ? 0 : v / max })
    );
  }

  function FeatureTile(props) {
    return h(
      "button",
      { type: "button", className: "mo-tile", onClick: props.onClick },
      h("span", { className: "mo-tile__icon" }, h(Icon, { name: props.icon || "calculator", size: 22 })),
      h("span", { className: "mo-tile__title" }, props.title),
      props.subtitle ? h("span", { className: "mo-tile__sub" }, props.subtitle) : null
    );
  }

  function TabBar(props) {
    var items = props.items || [];
    var state = React.useState(props.value !== undefined ? props.value : items[0] && items[0].id);
    var value = props.value !== undefined ? props.value : state[0];
    return h(
      "nav",
      { className: "mo-tabs", "aria-label": props.ariaLabel },
      items.map(function (it) {
        var on = it.id === value;
        return h(
          "button",
          {
            key: it.id,
            type: "button",
            className: cx("mo-tabs__item", on && "is-on"),
            "aria-current": on ? "page" : undefined,
            onClick: function () {
              if (props.value === undefined) state[1](it.id);
              if (props.onChange) props.onChange(it.id);
            }
          },
          h(Icon, { name: it.icon, size: 22 }),
          h("span", null, it.label)
        );
      })
    );
  }

  function Switch(props) {
    var state = React.useState(Boolean(props.defaultChecked));
    var checked = props.checked !== undefined ? props.checked : state[0];
    var id = React.useId();
    function toggle() {
      if (props.disabled) return;
      if (props.checked === undefined) state[1](!checked);
      if (props.onChange) props.onChange(!checked);
    }
    return h(
      "div",
      { className: "mo-switch-row" },
      props.label ? h("label", { htmlFor: id, className: "mo-switch-row__label" }, props.label) : null,
      h("button", {
        id: id,
        type: "button",
        role: "switch",
        "aria-checked": checked,
        disabled: props.disabled,
        className: cx("mo-switch", checked && "is-on"),
        onClick: toggle
      }, h("span", { className: "mo-switch__thumb" }))
    );
  }

  window.Moyeni = {
    Button: Button,
    SegmentedControl: SegmentedControl,
    GradeField: GradeField,
    SubjectRow: SubjectRow,
    AverageCard: AverageCard,
    FeatureTile: FeatureTile,
    TabBar: TabBar,
    Switch: Switch,
    Icon: Icon,
    icons: Object.keys(ICONS)
  };
})();
