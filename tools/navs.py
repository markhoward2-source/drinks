# one hand-drawn icon family per look: menu, value, add, pour, settings  (24x24, add is 72x72)
def plus(c,cy=36): return f'<path d="M36 {cy-10}V{cy+10}M26 {cy}H46" stroke="{c}" stroke-width="3" fill="none"/>'
SETS={
'1':dict(w=1.3,  # gothic: pointed arches
 menu='<path d="M12 2C7 5 5 7 5 11v11h14V11c0-4-2-6-7-9z"/><path d="M12 8v9M9 11h6"/>',
 value='<path d="M12 2l2 3-2 2-2-2zM12 7v14M7 22h10M4 8c3 2 5-1 8 0 3-1 5 2 8 0"/><path d="M4 8l-2 6c1 3 3 3 4 0zM20 8l-2 6c1 3 3 3 4 0z"/>',
 pour='<path d="M5 3h14c0 7-3 10-7 10S5 10 5 3z"/><path d="M12 13v3M10 17.500l2-1.500 2 1.500-2 1.500zM12 19v2M7 22c2-1 8-1 10 0"/><path d="M6 7c3 2 4-1 6 0s3 2 6 0"/>',
 cog='<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="2"/><path d="M12 2c3 3 3 5 0 8-3-3-3-5 0-8zM12 22c-3-3-3-5 0-8 3 3 3 5 0 8zM2 12c3-3 5-3 8 0-3 3-5 3-8 0zM22 12c-3 3-5 3-8 0 3-3 5-3 8 0z"/>',
 add=lambda a,bg,on:f'<path d="M36 2C48 22 62 34 62 47a26 24 0 0 1-52 0C10 34 24 22 36 2z" fill="{a}" stroke="#b8976a" stroke-width="1.5"/>'+plus(on,46)),
'2':dict(w=1.4,  # nautical: rope and brass
 menu='<path d="M5 3h13a2 2 0 0 1 2 2v16H7a2 2 0 0 1-2-2zM5 19a2 2 0 0 1 2-2h13"/><circle cx="12.500" cy="7" r="1.300"/><path d="M12.500 8.300V14M10 10h5M9.500 12c0 3 6 3 6 0"/>',
 value='<path d="M12 3L4 17M12 3l8 14M3 16q9 7 18 0"/><circle cx="12" cy="4" r="2"/><path d="M12 6v11M8 10h8"/>',
 pour='<path d="M5 6h11l-1 15H6zM16 9h2a3 3 0 0 1 0 8h-2.500M5.500 10h10M6 17h9M6 6c0-4 9-4 9 0"/>',
 cog='<circle cx="12" cy="12" r="10"/><path d="M12 3l2 7 7 2-7 2-2 7-2-7-7-2 7-2z"/><circle cx="12" cy="12" r="1.500"/>',
 add=lambda a,bg,on:f'<circle cx="36" cy="36" r="37" fill="{bg}"/>'+''.join(f'<path d="M36 36L36 3" stroke="{a}" stroke-width="4" stroke-linecap="round" transform="rotate({i*45} 36 36)"/>' for i in range(8))+f'<circle cx="36" cy="36" r="24" fill="{a}"/><circle cx="36" cy="36" r="18" fill="none" stroke="{bg}" stroke-width="1"/>'+plus(on)),
'3':dict(w=1.3,  # Victorian study: brass and wax
 menu='<path d="M3 6h6l2 2h10v13H3z"/><path d="M6 6V3h13v5"/><circle cx="12" cy="14.500" r="3"/>',
 value='<path d="M12 3v18M7 21h10M3 7q9-4 18 0"/><circle cx="12" cy="3.500" r="1.500"/><path d="M3 7l-2 7M3 7l2 7M1 14h4q-2 3-4 0zM21 7l-2 7M21 7l2 7M19 14h4q-2 3-4 0z"/>',
 pour='<path d="M10 3h4v2h-4zM10.500 5v4L6 13v6l2 2h8l2-2v-6l-4.500-4V5M6 15h12M9 15l3 4 3-4"/>',
 cog='<circle cx="7" cy="12" r="5"/><circle cx="7" cy="12" r="2"/><path d="M12 12h10M18 12v4M21 12v3"/>',
 add=lambda a,bg,on:''.join(f'<circle cx="36" cy="10" r="8" fill="{a}" transform="rotate({i*30} 36 36)"/>' for i in range(12))+f'<circle cx="36" cy="36" r="28" fill="{a}"/><circle cx="36" cy="36" r="21" fill="none" stroke="{on}" stroke-width="1"/>'+plus(on)),
'4':dict(w=1.1,  # Regency: fine line
 menu='<path d="M3 6h18v13H3zM3 6l9 7 9-7M3 19l7-7M21 19l-7-7"/><circle cx="12" cy="13" r="2" fill="currentColor"/>',
 value='<path d="M8 8h8c4 3 5 6 5 8 0 7-18 7-18 0 0-2 1-5 5-8zM8 8L6 3c3 2 4-1 6 0s3 2 6 0l-2 5M8 10h8"/><path d="M12 13v6M10 14.500h3a1.500 1.500 0 0 1 0 3h-3"/>',
 pour='<path d="M8 3h8c1 6-1 9-4 9s-5-3-4-9zM12 12v9M8 21.500h8M8 7h8"/>',
 cog=''.join(f'<ellipse cx="12" cy="6" rx="2.800" ry="4.200" transform="rotate({i*60} 12 12)"/>' for i in range(6))+'<circle cx="12" cy="12" r="2.200"/>',
 add=lambda a,bg,on:f'<ellipse cx="36" cy="36" rx="34" ry="38" fill="{bg}"/><ellipse cx="36" cy="36" rx="28" ry="34" fill="{bg}" stroke="{a}" stroke-width="1.500"/><ellipse cx="36" cy="36" rx="23" ry="29" fill="{a}"/><ellipse cx="36" cy="36" rx="31.500" ry="37" fill="none" stroke="{a}" stroke-dasharray="1 4" stroke-linecap="round" stroke-width="2"/>'+plus(on)),
'5':dict(w=1.7,  # Spain, 1920s: bold print
 menu='<path d="M5 2h14v18l-2.300 2-2.300-2-2.400 2-2.400-2-2.300 2L5 20zM8 7h8M8 11h8M8 15h5"/>',
 value='<ellipse cx="9" cy="7" rx="6" ry="2.500"/><path d="M3 7v10c0 1.500 2.700 2.500 6 2.500s6-1 6-2.500V7M3 12c0 1.500 2.700 2.500 6 2.500s6-1 6-2.500"/><circle cx="18" cy="17" r="4" />',
 pour='<path d="M10 2h4v3h-4zM11 5c0 4-7 7-6 12 1 6 13 6 14 0 1-5-6-8-6-12M5 4c2 0 4 6 5 9"/>',
 cog='<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/><path d="M12 3v6M12 15v6M3 12h6M15 12h6"/><circle cx="21" cy="4" r="2"/><path d="M19.500 5.500L17 8"/>',
 add=lambda a,bg,on:f'<circle cx="36" cy="36" r="33" fill="{a}"/><circle cx="36" cy="36" r="27" fill="none" stroke="{on}" stroke-width="1.500" stroke-dasharray="5 4"/>'+plus(on)),
}
