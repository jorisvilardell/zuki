import { Fragment as e, useEffect as t, useRef as n } from "react";
import { Fragment as r, jsx as i, jsxs as a } from "react/jsx-runtime";
//#region src/lib/Zuki.tsx
var o = {
	orange: {
		shell: "#F2552C",
		body: "#E24921",
		belly: "#FF8E63",
		helmet: "#FFC53D",
		ink: "#2B2B33",
		light: "#FFFFFF",
		comp: "#4F6EF7"
	},
	blue: {
		shell: "#4F6EF7",
		body: "#3A59E0",
		belly: "#86A0FB",
		helmet: "#FFC53D",
		ink: "#2B2B33",
		light: "#FFFFFF",
		comp: "#F2552C"
	},
	green: {
		shell: "#2EA043",
		body: "#238636",
		belly: "#56D364",
		helmet: "#FFC53D",
		ink: "#2B2B33",
		light: "#FFFFFF",
		comp: "#8250DF"
	},
	purple: {
		shell: "#8250DF",
		body: "#6E40C9",
		belly: "#A371F7",
		helmet: "#FFC53D",
		ink: "#2B2B33",
		light: "#FFFFFF",
		comp: "#E3B341"
	},
	yellow: {
		shell: "#E3B341",
		body: "#D29922",
		belly: "#F2CC60",
		helmet: "#F2552C",
		ink: "#2B2B33",
		light: "#FFFFFF",
		comp: "#4F6EF7"
	}
}, s = 260, c = {
	cx: 130,
	cy: 148,
	rx: 92,
	ry: 78
}, l = {
	lx: 101,
	rx: 159,
	cy: 126,
	r: 29
}, u = { r: 15 };
function d(e) {
	return Math.round(e * 10) / 10;
}
function f() {
	return {
		base: "M-18 -24 C8 -34 44 -30 60 -14 C66 -8 64 2 54 4 L10 3 C-2 5 -12 4 -20 -2 C-30 -10 -30 -18 -18 -24 Z",
		jaw: "M10 3 C26 5 44 12 50 20 C46 26 30 26 16 22 C8 19 6 10 10 3 Z"
	};
}
var p = ({ side: e, p: t, C: n, className: r }) => {
	let o = t.s == null ? 1 : t.s, s = !!t.flip, c = s ? -o : o, l = (s ? t.rot : t.rot + 180) * Math.PI / 180, u = t.cx + Math.cos(l) * 14 * o, p = t.cy + Math.sin(l) * 14 * o, m = f();
	return /* @__PURE__ */ a("g", {
		className: `zuk-claw zuk-claw-${e} ${r || ""}`,
		children: [/* @__PURE__ */ i("line", {
			className: "zuk-arm",
			x1: d(t.ax),
			y1: d(t.ay),
			x2: d(u),
			y2: d(p),
			stroke: n.shell,
			strokeWidth: "24",
			strokeLinecap: "round"
		}), /* @__PURE__ */ i("g", {
			className: "zuk-claw-pos",
			transform: `translate(${d(t.cx)} ${d(t.cy)}) rotate(${d(t.rot)}) scale(${d(c)} ${o})`,
			children: /* @__PURE__ */ a("g", {
				className: "zuk-claw-tip",
				children: [
					t.holdSign && /* @__PURE__ */ a("g", {
						transform: "translate(0, 0)",
						children: [/* @__PURE__ */ i("rect", {
							x: "-10",
							y: "-6",
							width: "145",
							height: "12",
							fill: n.ink
						}), /* @__PURE__ */ a("g", {
							transform: "translate(135, 0) rotate(90) scale(2.2)",
							children: [
								/* @__PURE__ */ i("polygon", {
									points: "0,-36 25,-25 36,0 25,25 0,36 -25,25 -36,0 -25,-25",
									fill: "#E63946",
									stroke: n.ink,
									strokeWidth: "2.5",
									strokeLinejoin: "round"
								}),
								/* @__PURE__ */ i("polygon", {
									points: "0,-30 21,-21 30,0 21,21 0,30 -21,21 -30,0 -21,-21",
									fill: "none",
									stroke: "#FFFFFF",
									strokeWidth: "1.5",
									strokeLinejoin: "round"
								}),
								/* @__PURE__ */ i("text", {
									x: "0",
									y: "6",
									fontFamily: "'Arial Black', 'Impact', sans-serif",
									fontSize: "19",
									fontWeight: "900",
									fill: "#FFFFFF",
									textAnchor: "middle",
									letterSpacing: "0",
									children: t.signText || "STOP"
								})
							]
						})]
					}),
					/* @__PURE__ */ i("path", {
						className: "zuk-jaw-fixed",
						d: m.base,
						fill: n.shell
					}),
					t.holdDoc && /* @__PURE__ */ i(j, { C: n }),
					/* @__PURE__ */ i("path", {
						className: "zuk-jaw",
						d: m.jaw,
						fill: n.shell,
						style: {
							transformBox: "fill-box",
							transformOrigin: "9% 0%"
						}
					})
				]
			})
		})]
	});
}, m = ({ C: e }) => /* @__PURE__ */ i("g", {
	className: "zuk-legs",
	children: [
		{
			x0: 92,
			x1: 84
		},
		{
			x0: 116,
			x1: 113
		},
		{
			x0: 144,
			x1: 147
		},
		{
			x0: 168,
			x1: 176
		}
	].map((t, n) => /* @__PURE__ */ i("line", {
		className: `zuk-leg zuk-leg-${n}`,
		x1: t.x0,
		y1: 206,
		x2: t.x1,
		y2: 232,
		stroke: e.shell,
		strokeWidth: 17,
		strokeLinecap: "round"
	}, n))
}), h = {
	none: () => null,
	helmet: ({ C: e }) => /* @__PURE__ */ a(r, { children: [/* @__PURE__ */ a("g", {
		className: "zuk-acc-front",
		children: [
			/* @__PURE__ */ i("path", {
				d: "M55 83 A 75 68 0 0 1 205 83 Z",
				fill: e.helmet
			}),
			/* @__PURE__ */ i("path", {
				d: "M113 83 L113 16 Q130 8 147 16 L147 83 Z",
				fill: e.helmet
			}),
			/* @__PURE__ */ i("path", {
				d: "M113 83 L113 16 Q130 8 147 16 L147 83 Z",
				fill: "rgba(255,255,255,0.15)"
			}),
			/* @__PURE__ */ i("path", {
				d: "M113 83 L113 16",
				stroke: "rgba(0,0,0,0.1)",
				strokeWidth: "2.5",
				fill: "none"
			}),
			/* @__PURE__ */ i("path", {
				d: "M147 83 L147 16",
				stroke: "rgba(0,0,0,0.1)",
				strokeWidth: "2.5",
				fill: "none"
			}),
			/* @__PURE__ */ i("path", {
				d: "M80 83 Q80 50 92 38",
				stroke: "rgba(0,0,0,0.1)",
				strokeWidth: "2.5",
				fill: "none",
				strokeLinecap: "round"
			}),
			/* @__PURE__ */ i("path", {
				d: "M180 83 Q180 50 168 38",
				stroke: "rgba(0,0,0,0.1)",
				strokeWidth: "2.5",
				fill: "none",
				strokeLinecap: "round"
			}),
			/* @__PURE__ */ i("path", {
				d: "M42 93 Q130 83 218 93 A 7 7 0 0 0 218 79 Q130 69 42 79 A 7 7 0 0 0 42 93 Z",
				fill: e.helmet
			}),
			/* @__PURE__ */ i("path", {
				d: "M42 93 Q130 83 218 93 A 7 7 0 0 0 218 79 Q130 69 42 79 A 7 7 0 0 0 42 93 Z",
				fill: "rgba(0,0,0,0.15)"
			}),
			/* @__PURE__ */ i("path", {
				d: "M42 89 Q130 79 218 89 A 7 7 0 0 0 218 75 Q130 65 42 75 A 7 7 0 0 0 42 89 Z",
				fill: e.helmet
			})
		]
	}), /* @__PURE__ */ a("g", {
		className: "zuk-acc-back",
		children: [
			/* @__PURE__ */ i("path", {
				d: "M55 83 A 75 68 0 0 1 205 83 Z",
				fill: e.helmet
			}),
			/* @__PURE__ */ i("path", {
				d: "M113 83 L113 16 Q130 8 147 16 L147 83 Z",
				fill: e.helmet
			}),
			/* @__PURE__ */ i("path", {
				d: "M113 83 L113 16 Q130 8 147 16 L147 83 Z",
				fill: "rgba(255,255,255,0.15)"
			}),
			/* @__PURE__ */ i("path", {
				d: "M113 83 L113 16",
				stroke: "rgba(0,0,0,0.1)",
				strokeWidth: "2.5",
				fill: "none"
			}),
			/* @__PURE__ */ i("path", {
				d: "M147 83 L147 16",
				stroke: "rgba(0,0,0,0.1)",
				strokeWidth: "2.5",
				fill: "none"
			}),
			/* @__PURE__ */ i("path", {
				d: "M42 89 Q130 79 218 89 L 218 93 Q130 83 42 93 Z",
				fill: "rgba(0,0,0,0.15)"
			}),
			/* @__PURE__ */ i("path", {
				d: "M42 85 Q130 75 218 85 L 218 89 Q130 79 42 89 Z",
				fill: e.helmet
			})
		]
	})] }),
	cap: ({ C: e }) => /* @__PURE__ */ a(r, { children: [/* @__PURE__ */ a("g", {
		className: "zuk-acc-front",
		children: [
			/* @__PURE__ */ i("path", {
				d: "M58 84 Q5 88 10 105 Q60 110 132 96 Z",
				fill: e.helmet
			}),
			/* @__PURE__ */ i("path", {
				d: "M10 105 Q15 111 65 112 Q125 102 132 96 Q60 110 10 105 Z",
				fill: "rgba(0,0,0,0.1)"
			}),
			/* @__PURE__ */ i("path", {
				d: "M58 84 A74 58 0 0 1 206 84 A 74 12 0 0 1 58 84 Z",
				fill: e.helmet
			}),
			/* @__PURE__ */ i("path", {
				d: "M132 26 Q132 55 132 96",
				stroke: "rgba(0,0,0,0.15)",
				strokeWidth: "2",
				fill: "none"
			}),
			/* @__PURE__ */ i("path", {
				d: "M132 26 Q90 45 70 88",
				stroke: "rgba(0,0,0,0.15)",
				strokeWidth: "2",
				fill: "none"
			}),
			/* @__PURE__ */ i("path", {
				d: "M132 26 Q174 45 194 88",
				stroke: "rgba(0,0,0,0.15)",
				strokeWidth: "2",
				fill: "none"
			}),
			/* @__PURE__ */ i("circle", {
				cx: "102",
				cy: "50",
				r: "2.5",
				fill: "rgba(0,0,0,0.15)"
			}),
			/* @__PURE__ */ i("circle", {
				cx: "162",
				cy: "50",
				r: "2.5",
				fill: "rgba(0,0,0,0.15)"
			}),
			/* @__PURE__ */ i("path", {
				d: "M58 84 A 74 12 0 0 0 206 84",
				stroke: "rgba(0,0,0,0.15)",
				strokeWidth: "3",
				fill: "none"
			}),
			/* @__PURE__ */ i("ellipse", {
				cx: "132",
				cy: "26",
				rx: "8",
				ry: "4",
				fill: e.helmet
			}),
			/* @__PURE__ */ i("path", {
				d: "M124 26 A 8 4 0 0 0 140 26",
				stroke: "rgba(0,0,0,0.15)",
				strokeWidth: "1.5",
				fill: "none"
			})
		]
	}), /* @__PURE__ */ a("g", {
		className: "zuk-acc-back",
		children: [
			/* @__PURE__ */ i("path", {
				d: "M58 84 A74 58 0 0 1 206 84 A 74 12 0 0 1 58 84 Z",
				fill: e.helmet
			}),
			/* @__PURE__ */ i("path", {
				d: "M100 84 A 32 20 0 0 1 164 84 Z",
				fill: e.body
			}),
			/* @__PURE__ */ i("path", {
				d: "M100 84 A 32 20 0 0 1 164 84 Z",
				fill: "rgba(0,0,0,0.2)"
			}),
			/* @__PURE__ */ i("path", {
				d: "M110 82 L 154 82",
				stroke: e.ink,
				strokeWidth: "4",
				fill: "none"
			}),
			/* @__PURE__ */ i("path", {
				d: "M132 26 Q132 55 132 64",
				stroke: "rgba(0,0,0,0.15)",
				strokeWidth: "2",
				fill: "none"
			}),
			/* @__PURE__ */ i("path", {
				d: "M132 26 Q90 45 70 88",
				stroke: "rgba(0,0,0,0.15)",
				strokeWidth: "2",
				fill: "none"
			}),
			/* @__PURE__ */ i("path", {
				d: "M132 26 Q174 45 194 88",
				stroke: "rgba(0,0,0,0.15)",
				strokeWidth: "2",
				fill: "none"
			}),
			/* @__PURE__ */ i("ellipse", {
				cx: "132",
				cy: "26",
				rx: "8",
				ry: "4",
				fill: e.helmet
			})
		]
	})] }),
	beanie: ({ C: e }) => /* @__PURE__ */ a(r, { children: [/* @__PURE__ */ a("g", {
		className: "zuk-acc-front",
		children: [
			/* @__PURE__ */ i("path", {
				d: "M54 82 A76 60 0 0 1 206 82 Z",
				fill: e.helmet
			}),
			/* @__PURE__ */ i("rect", {
				x: "50",
				y: "76",
				width: "160",
				height: "18",
				rx: "9",
				fill: e.ink
			}),
			/* @__PURE__ */ i("circle", {
				cx: "130",
				cy: "20",
				r: "11",
				fill: e.ink
			})
		]
	}), /* @__PURE__ */ a("g", {
		className: "zuk-acc-back",
		children: [
			/* @__PURE__ */ i("path", {
				d: "M54 82 A76 60 0 0 1 206 82 Z",
				fill: e.helmet
			}),
			/* @__PURE__ */ i("rect", {
				x: "50",
				y: "76",
				width: "160",
				height: "18",
				rx: "9",
				fill: e.ink
			}),
			/* @__PURE__ */ i("circle", {
				cx: "130",
				cy: "22",
				r: "11",
				fill: e.ink
			})
		]
	})] }),
	headset: ({ C: e }) => /* @__PURE__ */ a(r, { children: [/* @__PURE__ */ a("g", {
		className: "zuk-acc-front",
		children: [
			/* @__PURE__ */ i("path", {
				d: "M58 86 A78 70 0 0 1 202 86",
				stroke: e.ink,
				strokeWidth: "14",
				fill: "none",
				strokeLinecap: "round"
			}),
			/* @__PURE__ */ i("rect", {
				x: "42",
				y: "78",
				width: "28",
				height: "40",
				rx: "12",
				fill: e.ink
			}),
			/* @__PURE__ */ i("rect", {
				x: "190",
				y: "78",
				width: "28",
				height: "40",
				rx: "12",
				fill: e.ink
			}),
			/* @__PURE__ */ i("path", {
				d: "M204 116 Q214 150 176 162",
				stroke: e.ink,
				strokeWidth: "9",
				fill: "none",
				strokeLinecap: "round"
			}),
			/* @__PURE__ */ i("circle", {
				cx: "174",
				cy: "164",
				r: "9",
				fill: e.helmet
			})
		]
	}), /* @__PURE__ */ a("g", {
		className: "zuk-acc-back",
		children: [
			/* @__PURE__ */ i("path", {
				d: "M58 86 A78 70 0 0 1 202 86",
				stroke: e.ink,
				strokeWidth: "14",
				fill: "none",
				strokeLinecap: "round"
			}),
			/* @__PURE__ */ i("rect", {
				x: "42",
				y: "78",
				width: "28",
				height: "40",
				rx: "12",
				fill: e.ink
			}),
			/* @__PURE__ */ i("rect", {
				x: "190",
				y: "78",
				width: "28",
				height: "40",
				rx: "12",
				fill: e.ink
			})
		]
	})] }),
	party: ({ C: e }) => /* @__PURE__ */ a(r, { children: [/* @__PURE__ */ a("g", {
		className: "zuk-acc-front",
		children: [
			/* @__PURE__ */ i("path", {
				d: "M130 6 L172 90 L88 90 Z",
				fill: e.helmet
			}),
			/* @__PURE__ */ i("path", {
				d: "M130 6 L150 46 L110 46 Z",
				fill: e.ink,
				opacity: "0.18"
			}),
			/* @__PURE__ */ i("circle", {
				cx: "130",
				cy: "8",
				r: "10",
				fill: e.ink
			})
		]
	}), /* @__PURE__ */ a("g", {
		className: "zuk-acc-back",
		children: [
			/* @__PURE__ */ i("path", {
				d: "M130 6 L172 90 L88 90 Z",
				fill: e.helmet
			}),
			/* @__PURE__ */ i("path", {
				d: "M130 6 L150 46 L110 46 Z",
				fill: e.ink,
				opacity: "0.18"
			}),
			/* @__PURE__ */ i("circle", {
				cx: "130",
				cy: "8",
				r: "10",
				fill: e.ink
			}),
			/* @__PURE__ */ i("path", {
				d: "M88 90 Q 130 110 172 90",
				stroke: "rgba(0,0,0,0.2)",
				strokeWidth: "2",
				fill: "none"
			})
		]
	})] })
}, ee = ({ name: e, C: t }) => {
	let n = h[e] || h.helmet;
	return /* @__PURE__ */ i("g", {
		className: `zuk-casque zuk-acc-${e}`,
		children: /* @__PURE__ */ i(n, { C: t })
	});
}, g = ({ C: t, look: n = {
	dx: 0,
	dy: 4
} }) => {
	let r = (r) => {
		let o = r + n.dx, s = l.cy + n.dy;
		return /* @__PURE__ */ a(e, { children: [
			/* @__PURE__ */ i("circle", {
				cx: r,
				cy: l.cy,
				r: l.r,
				fill: t.light
			}),
			/* @__PURE__ */ i("circle", {
				className: "zuk-pupil",
				cx: d(o),
				cy: d(s),
				r: u.r,
				fill: t.ink
			}),
			/* @__PURE__ */ i("circle", {
				className: "zuk-eye-glint",
				cx: d(o + 5),
				cy: d(s - 6),
				r: "5.5",
				fill: t.light
			})
		] }, r);
	};
	return /* @__PURE__ */ a("g", {
		className: "zuk-eyes zuk-eyes-blink",
		children: [r(l.lx), r(l.rx)]
	});
}, _ = ({ C: e }) => {
	let t = (t) => /* @__PURE__ */ i("path", {
		d: `M${t - 20} ${l.cy} Q${t} ${l.cy + 20} ${t + 20} ${l.cy}`,
		stroke: e.ink,
		strokeWidth: "8",
		fill: "none",
		strokeLinecap: "round"
	}, t);
	return /* @__PURE__ */ a("g", {
		className: "zuk-eyes",
		children: [t(l.lx), t(l.rx)]
	});
}, v = ({ C: e }) => {
	let t = (t) => /* @__PURE__ */ i("path", {
		d: `M${t - 19} ${l.cy + 6} Q${t} ${l.cy - 16} ${t + 19} ${l.cy + 6}`,
		stroke: e.ink,
		strokeWidth: "8",
		fill: "none",
		strokeLinecap: "round"
	}, t);
	return /* @__PURE__ */ a("g", {
		className: "zuk-eyes",
		children: [t(l.lx), t(l.rx)]
	});
}, y = ({ C: t, look: n = {
	dx: 0,
	dy: 2
} }) => {
	let r = (r) => {
		let o = r + n.dx, s = l.cy + n.dy;
		return /* @__PURE__ */ a(e, { children: [
			/* @__PURE__ */ i("circle", {
				cx: r,
				cy: l.cy,
				r: l.r,
				fill: t.light
			}),
			/* @__PURE__ */ i("circle", {
				className: "zuk-pupil",
				cx: d(o),
				cy: d(s),
				r: u.r,
				fill: t.ink
			}),
			/* @__PURE__ */ i("circle", {
				className: "zuk-eye-glint",
				cx: d(o + 5),
				cy: d(s - 6),
				r: "6",
				fill: t.light
			}),
			/* @__PURE__ */ i("circle", {
				className: "zuk-eye-glint",
				cx: d(o - 5),
				cy: d(s + 5),
				r: "3",
				fill: t.light
			})
		] }, r);
	};
	return /* @__PURE__ */ a("g", {
		className: "zuk-eyes zuk-eyes-blink",
		children: [r(l.lx), r(l.rx)]
	});
}, b = ({ C: t, look: n = {
	dx: 0,
	dy: 4
} }) => {
	let r = (r) => {
		let o = r + n.dx, s = l.cy + n.dy;
		return /* @__PURE__ */ a(e, { children: [
			/* @__PURE__ */ i("circle", {
				cx: r,
				cy: l.cy,
				r: l.r,
				fill: t.light
			}),
			/* @__PURE__ */ i("circle", {
				className: "zuk-pupil",
				cx: d(o),
				cy: d(s),
				r: u.r,
				fill: t.ink
			}),
			/* @__PURE__ */ i("circle", {
				className: "zuk-eye-glint",
				cx: d(o + 4),
				cy: d(s - 5),
				r: "5",
				fill: t.light
			}),
			/* @__PURE__ */ i("circle", {
				className: "zuk-sparkle-star",
				cx: d(o - 7),
				cy: d(s + 7),
				r: "3.5",
				fill: t.light
			}),
			/* @__PURE__ */ i("circle", {
				className: "zuk-sparkle-star zuk-sparkle-star-alt",
				cx: d(o + 9),
				cy: d(s - 9),
				r: "4.5",
				fill: t.light
			})
		] }, r);
	};
	return /* @__PURE__ */ a("g", {
		className: "zuk-eyes zuk-eyes-blink",
		children: [r(l.lx), r(l.rx)]
	});
}, x = {
	smile: "M108 164 Q130 186 152 164",
	neutral: "M112 172 L148 172",
	small: "M120 172 Q130 180 140 172",
	worried: "M112 174 Q130 166 148 174"
}, S = ({ C: e, d: t = x.smile }) => /* @__PURE__ */ i("path", {
	className: "zuk-mouth",
	d: t,
	stroke: e.ink,
	strokeWidth: "8",
	fill: "none",
	strokeLinecap: "round"
}), C = ({ C: e }) => /* @__PURE__ */ i("g", {
	className: "zuk-mouth",
	children: /* @__PURE__ */ i("path", {
		d: "M104 162 Q130 168 156 162 Q150 196 130 196 Q110 196 104 162 Z",
		fill: e.ink
	})
}), te = ({ C: e }) => /* @__PURE__ */ i("g", {
	className: "zuk-mouth zuk-mouth-snore",
	children: /* @__PURE__ */ i("ellipse", {
		cx: "130",
		cy: "172",
		rx: "6",
		ry: "6",
		fill: e.ink
	})
}), ne = ({ C: e }) => /* @__PURE__ */ i("g", {
	className: "zuk-mouth zuk-mouth-no",
	children: /* @__PURE__ */ i("ellipse", {
		cx: "130",
		cy: "174",
		rx: "8",
		ry: "6",
		fill: e.ink
	})
}), w = ({ C: e }) => /* @__PURE__ */ i("g", {
	className: "zuk-mouth",
	children: /* @__PURE__ */ i("circle", {
		cx: "130",
		cy: "174",
		r: "8",
		fill: e.ink
	})
}), re = ({ C: e }) => /* @__PURE__ */ i("g", {
	className: "zuk-mouth zuk-mouth-talk",
	children: /* @__PURE__ */ i("path", {
		d: "M 114 166 Q 130 170 146 166 Q 142 184 130 184 Q 118 184 114 166 Z",
		fill: e.ink,
		className: "zuk-mouth-talk-path"
	})
}), ie = ({ C: e }) => /* @__PURE__ */ i("g", {
	className: "zuk-mouth zuk-mouth-dance",
	children: /* @__PURE__ */ i("path", {
		d: "M 126 170 Q 130 166 134 170 Q 136 176 130 176 Q 124 176 126 170 Z",
		fill: e.ink,
		className: "zuk-mouth-dance-smile"
	})
}), ae = ({ C: e }) => /* @__PURE__ */ a("g", {
	className: "zuk-mouth zuk-mouth-laugh",
	children: [/* @__PURE__ */ i("path", {
		d: "M106 166 Q130 172 154 166 Q150 200 130 200 Q110 200 106 166 Z",
		fill: e.ink
	}), /* @__PURE__ */ i("path", {
		d: "M116 186 Q130 176 144 186 Q140 196 130 196 Q120 196 116 186 Z",
		fill: "#FF7096"
	})]
}), oe = ({ C: e }) => /* @__PURE__ */ i("g", {
	className: "zuk-plastron",
	children: /* @__PURE__ */ i("ellipse", {
		cx: "130",
		cy: "170",
		rx: "55",
		ry: "49",
		fill: e.belly
	})
}), T = ({ C: e }) => /* @__PURE__ */ i("g", {
	className: "zuk-carapace",
	children: /* @__PURE__ */ i("ellipse", {
		cx: c.cx,
		cy: c.cy,
		rx: c.rx,
		ry: c.ry,
		fill: e.body
	})
}), E = {
	ax: 58,
	ay: 180,
	cx: 30,
	cy: 172,
	rot: 18,
	s: .6,
	flip: !0
}, D = {
	ax: 202,
	ay: 180,
	cx: 230,
	cy: 172,
	rot: 342,
	s: .6
};
function O(e, t, n, r, a) {
	let o = "";
	for (let r = 0; r < 10; r++) {
		let i = Math.PI / 5 * r - Math.PI / 2, a = r % 2 == 0 ? n : n * .45;
		o += `${d(e + a * Math.cos(i))},${d(t + a * Math.sin(i))} `;
	}
	return /* @__PURE__ */ i("polygon", {
		points: o.trim(),
		fill: r
	}, a);
}
function k(e, t, n, r) {
	let a = n * .62, o = n * .34, s = "";
	for (let r = 0; r < 16; r++) {
		let i = Math.PI / 8 * r, o = r % 2 == 0 ? n : a;
		s += (r === 0 ? "M" : "L") + d(e + o * Math.cos(i)) + " " + d(t + o * Math.sin(i)) + " ";
	}
	return s += "Z", s += ` M ${d(e - o)} ${d(t)} A ${d(o)} ${d(o)} 0 1 0 ${d(e + o)} ${d(t)} A ${d(o)} ${d(o)} 0 1 0 ${d(e - o)} ${d(t)} Z`, /* @__PURE__ */ i("path", {
		d: s,
		fill: r,
		fillRule: "evenodd"
	});
}
var se = ({ C: e }) => /* @__PURE__ */ a("g", {
	className: "zuk-props zuk-props-gears",
	children: [/* @__PURE__ */ i("g", {
		className: "zuk-gear-a",
		children: k(75, 48, 25, "currentColor")
	}), /* @__PURE__ */ i("g", {
		className: "zuk-gear-b",
		children: /* @__PURE__ */ i("g", {
			transform: "rotate(22.5 49 22)",
			children: k(49, 22, 20, e.helmet)
		})
	})]
}), A = ({ C: e }) => /* @__PURE__ */ a("g", {
	className: "zuk-props zuk-props-music",
	children: [
		/* @__PURE__ */ i("g", {
			className: "zuk-music-note zuk-music-note-1",
			children: /* @__PURE__ */ i("path", {
				d: "M12 24 A 4 3 0 1 1 8 21 L 14 21 L 14 6 Q 18 6 22 10 L 20 11 Q 18 8 16 8 L 16 24 Z",
				fill: e.comp
			})
		}),
		/* @__PURE__ */ i("g", {
			className: "zuk-music-note zuk-music-note-2",
			children: /* @__PURE__ */ i("path", {
				d: "M12 24 A 4 3 0 1 1 8 21 L 14 21 L 14 6 Q 18 6 22 10 L 20 11 Q 18 8 16 8 L 16 24 Z",
				fill: e.comp
			})
		}),
		/* @__PURE__ */ i("g", {
			className: "zuk-music-note zuk-music-note-3",
			children: /* @__PURE__ */ i("path", {
				d: "M12 24 A 4 3 0 1 1 8 21 L 14 21 L 14 6 Q 18 6 22 10 L 20 11 Q 18 8 16 8 L 16 24 Z",
				fill: e.comp
			})
		})
	]
}), j = ({ C: e, transform: t }) => /* @__PURE__ */ i("g", {
	className: "zuk-props zuk-props-doc",
	children: /* @__PURE__ */ a("g", {
		transform: "translate(20, -10) rotate(-90)",
		children: [
			/* @__PURE__ */ i("rect", {
				x: "-20",
				y: "-70",
				width: "128",
				height: "160",
				rx: "8",
				fill: "rgba(0,0,0,0.10)",
				transform: "translate(6 8)"
			}),
			/* @__PURE__ */ i("rect", {
				x: "-20",
				y: "-70",
				width: "128",
				height: "160",
				rx: "8",
				fill: e.light,
				stroke: "rgba(0,0,0,0.07)",
				strokeWidth: "3"
			}),
			/* @__PURE__ */ a("g", {
				stroke: e.shell,
				strokeWidth: "10",
				strokeLinecap: "round",
				children: [
					/* @__PURE__ */ i("line", {
						x1: "0",
						y1: "-30",
						x2: "88",
						y2: "-30"
					}),
					/* @__PURE__ */ i("line", {
						x1: "0",
						y1: "0",
						x2: "88",
						y2: "0"
					}),
					/* @__PURE__ */ i("line", {
						x1: "0",
						y1: "30",
						x2: "60",
						y2: "30"
					})
				]
			}),
			/* @__PURE__ */ i("path", {
				d: "M10 60 l14 16 32 -36",
				stroke: e.helmet,
				strokeWidth: "12",
				fill: "none",
				strokeLinecap: "round",
				strokeLinejoin: "round"
			})
		]
	})
}), M = ({ C: e }) => /* @__PURE__ */ i("path", {
	className: "zuk-eyebrow",
	d: "M146 98 Q160 90 174 98",
	stroke: e.ink,
	strokeWidth: "7",
	fill: "none",
	strokeLinecap: "round"
}), N = ({ C: e }) => /* @__PURE__ */ i("g", {
	className: "zuk-props zuk-props-q",
	children: /* @__PURE__ */ i("text", {
		x: "206",
		y: "64",
		fontFamily: "system-ui, sans-serif",
		fontSize: "58",
		fontWeight: "800",
		fill: "currentColor",
		children: "?"
	})
}), P = ({ C: e }) => /* @__PURE__ */ a("g", {
	className: "zuk-props-burst",
	children: [
		/* @__PURE__ */ i("g", {
			className: "zuk-star-1",
			children: O(130, 29, 8, e.helmet, "s1")
		}),
		/* @__PURE__ */ i("g", {
			className: "zuk-star-2",
			children: O(175, 42, 10, e.helmet, "s2")
		}),
		/* @__PURE__ */ i("g", {
			className: "zuk-star-3",
			children: O(85, 43, 10, e.helmet, "s3")
		}),
		/* @__PURE__ */ i("g", {
			className: "zuk-star-4",
			children: O(100, 20, 5, e.helmet, "s4")
		}),
		/* @__PURE__ */ i("g", {
			className: "zuk-star-5",
			children: O(150, 28, 6, e.helmet, "s5")
		})
	]
}), ce = ({ C: e }) => /* @__PURE__ */ a("g", {
	className: "zuk-props zuk-props-wrench",
	transform: "rotate(-32 196 150)",
	children: [/* @__PURE__ */ i("rect", {
		x: "188",
		y: "96",
		width: "16",
		height: "74",
		rx: "8",
		fill: e.ink
	}), /* @__PURE__ */ i("path", {
		d: "M178 96 a18 18 0 1 1 36 0 l-8 0 a10 10 0 1 0 -20 0 Z",
		fill: e.ink
	})]
}), le = ({ C: e }) => /* @__PURE__ */ a("g", {
	className: "zuk-props zuk-props-z",
	fontFamily: "system-ui, sans-serif",
	fontWeight: "800",
	fill: e.body,
	children: [
		/* @__PURE__ */ i("text", {
			className: "zuk-z-1",
			x: "188",
			y: "92",
			fontSize: "26",
			children: "Z"
		}),
		/* @__PURE__ */ i("text", {
			className: "zuk-z-2",
			x: "208",
			y: "66",
			fontSize: "34",
			children: "Z"
		}),
		/* @__PURE__ */ i("text", {
			className: "zuk-z-3",
			x: "226",
			y: "40",
			fontSize: "22",
			opacity: "0.6",
			children: "z"
		})
	]
}), F = ({ pose: e = "reference", view: r = "front", theme: l = "orange", accessory: u = "none", accessoryColor: d, mono: f = "", monoBg: h = "#FFFFFF", anim: O = "", size: k = 260, className: j = "", title: F, stopText: I = "STOP", hideLimbs: L = !1, extra: R, style: ue, isAnimating: z = !0, animationProgress: B = null }) => {
	let V = n(null);
	t(() => {
		if (!V.current) return;
		let e = setTimeout(() => {
			let e = V.current?.getAnimations({ subtree: !0 }) || [];
			z ? (V.current?.unpauseAnimations(), e.forEach((e) => {
				e.playState === "paused" && e.play();
			})) : (V.current?.pauseAnimations(), e.forEach((e) => {
				if (e.pause(), typeof B == "number") {
					let t = e.effect?.getComputedTiming()?.duration;
					t && typeof t == "number" && (e.currentTime = B / 100 * t + .1);
				}
			}), typeof B == "number" && V.current?.setCurrentTime(B / 100 * 2.5));
		}, 50);
		return () => clearTimeout(e);
	}, [
		z,
		B,
		j
	]);
	let H = !!f, U = { ...H ? {
		shell: f,
		body: f,
		belly: f,
		helmet: f,
		ink: h,
		light: h
	} : o[l] || o.orange };
	d && (U.helmet = d);
	let W = { ...E }, G = { ...D }, K = /* @__PURE__ */ i(g, { C: U }), q = /* @__PURE__ */ i(S, { C: U }), J = null, Y = null, X = null;
	switch (e) {
		case "idle": break;
		case "hello":
			W = { ...E }, K = /* @__PURE__ */ i(g, { C: U }), q = /* @__PURE__ */ i(S, {
				C: U,
				d: x.smile
			});
			break;
		case "process":
			K = /* @__PURE__ */ i(v, { C: U }), q = /* @__PURE__ */ i(S, {
				C: U,
				d: x.small
			}), Y = /* @__PURE__ */ i(se, { C: U });
			break;
		case "quote":
			W = { ...E }, G = {
				ax: 202,
				ay: 180,
				cx: 200,
				cy: 140,
				rot: 100,
				s: .48,
				holdDoc: !0
			}, q = /* @__PURE__ */ i(S, { C: U });
			break;
		case "perplexed":
			W = {
				ax: 50,
				ay: 160,
				cx: 20,
				cy: 110,
				rot: 25,
				s: .6,
				flip: !0
			}, G = {
				ax: 210,
				ay: 160,
				cx: 240,
				cy: 110,
				rot: 335,
				s: .6
			}, K = /* @__PURE__ */ i(g, {
				C: U,
				look: {
					dx: 5,
					dy: -1
				}
			}), q = /* @__PURE__ */ i(S, {
				C: U,
				d: x.neutral
			}), J = /* @__PURE__ */ i(M, { C: U }), X = /* @__PURE__ */ i(N, { C: U });
			break;
		case "success":
			W = {
				ax: 62,
				ay: 152,
				cx: 48,
				cy: 80,
				rot: 55,
				s: .56,
				flip: !0
			}, G = {
				ax: 198,
				ay: 152,
				cx: 212,
				cy: 80,
				rot: 305,
				s: .56
			}, K = /* @__PURE__ */ i(y, { C: U }), q = /* @__PURE__ */ i(C, { C: U }), X = /* @__PURE__ */ i(P, { C: U });
			break;
		case "travaille":
			G = {
				ax: 200,
				ay: 170,
				cx: 204,
				cy: 150,
				rot: 290,
				s: .52
			}, X = /* @__PURE__ */ i(ce, { C: U }), q = /* @__PURE__ */ i(S, {
				C: U,
				d: x.small
			});
			break;
		case "endormi":
			W = {
				...E,
				rot: -2
			}, G = {
				...D,
				rot: 2
			}, K = /* @__PURE__ */ i(_, { C: U }), q = /* @__PURE__ */ i(te, { C: U }), X = /* @__PURE__ */ i(le, { C: U });
			break;
		case "stop":
			W = { ...E }, G = {
				ax: 200,
				ay: 160,
				cx: 230,
				cy: 120,
				rot: 270,
				s: .7,
				holdSign: !0,
				signText: I
			}, K = /* @__PURE__ */ i(v, { C: U }), q = /* @__PURE__ */ i(S, {
				C: U,
				d: x.neutral
			});
			break;
		case "present-left":
			W = {
				ax: 60,
				ay: 170,
				cx: 32,
				cy: 160,
				rot: 15,
				s: .6,
				flip: !0
			};
			break;
		case "present-right":
			G = {
				ax: 200,
				ay: 170,
				cx: 228,
				cy: 160,
				rot: -15,
				s: .6
			};
			break;
		case "present-center":
			W = {
				ax: 60,
				ay: 170,
				cx: 32,
				cy: 160,
				rot: 15,
				s: .6,
				flip: !0
			}, G = {
				ax: 200,
				ay: 170,
				cx: 228,
				cy: 160,
				rot: -15,
				s: .6
			};
			break;
	}
	let Z = `zuk ${j}`.trim();
	Z.includes("anim-no") ? q = /* @__PURE__ */ i(ne, { C: U }) : Z.includes("anim-curious") ? (K = /* @__PURE__ */ i(b, { C: U }), q = /* @__PURE__ */ i(w, { C: U })) : Z.includes("anim-laugh") ? (K = /* @__PURE__ */ i(_, { C: U }), q = /* @__PURE__ */ i(ae, { C: U })) : Z.includes("anim-dance") ? (q = /* @__PURE__ */ i(ie, { C: U }), X = /* @__PURE__ */ i(A, { C: U })) : Z.includes("anim-wobble") ? (K = /* @__PURE__ */ i(b, { C: U }), q = /* @__PURE__ */ i(S, {
		C: U,
		d: x.smile
	})) : Z.includes("anim-excited") ? (K = /* @__PURE__ */ i(y, { C: U }), q = /* @__PURE__ */ i(C, { C: U })) : Z.includes("anim-stretch") ? (K = /* @__PURE__ */ i(_, { C: U }), q = /* @__PURE__ */ i(w, { C: U })) : Z.includes("anim-stomp") ? (K = /* @__PURE__ */ i(v, { C: U }), q = /* @__PURE__ */ i(S, {
		C: U,
		d: x.worried
	})) : (Z.includes("anim-talk") || Z.includes("anim-quote") || Z.includes("anim-present")) && (q = /* @__PURE__ */ i(re, { C: U }));
	let Q = [
		"quote",
		"success",
		"perplexed",
		"stop",
		"present-center"
	].includes(e), $ = L ? null : /* @__PURE__ */ a("g", {
		className: "zuk-pinces-front",
		children: [/* @__PURE__ */ i(p, {
			side: "left",
			p: W,
			C: U,
			className: "zuk-claw-left-front"
		}), /* @__PURE__ */ i(p, {
			side: "right",
			p: G,
			C: U,
			className: "zuk-claw-right-front"
		})]
	});
	return /* @__PURE__ */ a("svg", {
		ref: V,
		className: Z,
		viewBox: `0 0 ${s} ${s}`,
		width: k,
		height: k,
		style: {
			overflow: "visible",
			...ue
		},
		xmlns: "http://www.w3.org/2000/svg",
		"data-pose": e,
		children: [F && /* @__PURE__ */ i("title", { children: F }), /* @__PURE__ */ a("g", {
			className: "zuk-root",
			children: [
				/* @__PURE__ */ a("defs", { children: [
					/* @__PURE__ */ a("radialGradient", {
						id: "zuk-shadow",
						cx: "20%",
						cy: "20%",
						r: "80%",
						fx: "20%",
						fy: "20%",
						children: [
							/* @__PURE__ */ i("stop", {
								offset: "0%",
								stopColor: "#000",
								stopOpacity: "0"
							}),
							/* @__PURE__ */ i("stop", {
								offset: "70%",
								stopColor: "#000",
								stopOpacity: "0.02"
							}),
							/* @__PURE__ */ i("stop", {
								offset: "100%",
								stopColor: "#000",
								stopOpacity: "0.12"
							})
						]
					}),
					/* @__PURE__ */ a("radialGradient", {
						id: "zuk-highlight",
						cx: "30%",
						cy: "25%",
						r: "70%",
						fx: "30%",
						fy: "25%",
						children: [/* @__PURE__ */ i("stop", {
							offset: "0%",
							stopColor: "#fff",
							stopOpacity: "0.12"
						}), /* @__PURE__ */ i("stop", {
							offset: "30%",
							stopColor: "#fff",
							stopOpacity: "0"
						})]
					}),
					/* @__PURE__ */ i("clipPath", {
						id: "zuk-body-clip",
						children: /* @__PURE__ */ i("ellipse", {
							cx: c.cx,
							cy: c.cy,
							rx: c.rx,
							ry: c.ry
						})
					})
				] }),
				!L && /* @__PURE__ */ i(m, { C: U }),
				!L && /* @__PURE__ */ a("g", {
					className: "zuk-pinces-back",
					children: [/* @__PURE__ */ i(p, {
						side: "left",
						p: W,
						C: U,
						className: "zuk-claw-left-back"
					}), /* @__PURE__ */ i(p, {
						side: "right",
						p: G,
						C: U,
						className: "zuk-claw-right-back"
					})]
				}),
				/* @__PURE__ */ a("g", {
					className: "zuk-body-core",
					children: [
						/* @__PURE__ */ i(T, { C: U }),
						/* @__PURE__ */ i("ellipse", {
							className: "zuk-shading",
							cx: c.cx,
							cy: c.cy,
							rx: c.rx,
							ry: c.ry,
							fill: "url(#zuk-shadow)",
							pointerEvents: "none"
						}),
						/* @__PURE__ */ i("ellipse", {
							className: "zuk-highlight",
							cx: c.cx,
							cy: c.cy,
							rx: c.rx,
							ry: c.ry,
							fill: "url(#zuk-highlight)",
							pointerEvents: "none"
						}),
						!Q && $,
						/* @__PURE__ */ a("g", {
							clipPath: "url(#zuk-body-clip)",
							children: [!H && /* @__PURE__ */ i(oe, { C: U }), /* @__PURE__ */ a("g", {
								className: "zuk-face-group",
								children: [
									K,
									q,
									J
								]
							})]
						}),
						/* @__PURE__ */ a("g", {
							className: "zuk-accessory-group",
							children: [/* @__PURE__ */ i(ee, {
								name: u,
								C: U
							}), Y]
						}),
						Q && $
					]
				}),
				X,
				R && /* @__PURE__ */ i("g", { dangerouslySetInnerHTML: { __html: R } })
			]
		})]
	});
}, I = ({ theme: e = "orange", size: t }) => /* @__PURE__ */ i(F, {
	pose: "idle",
	theme: e,
	size: t,
	accessory: "helmet",
	hideLimbs: !0
});
//#endregion
export { F as Zuki, F as default, I as ZukiFavicon };
