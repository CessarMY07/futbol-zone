import { productos } from "./productos";

export const menuPrincipal = [
  { texto: "Inicio", href: "/" },
  { texto: "Camisetas", href: "/camisetas" },
  { texto: "Balones", href: "/balones" },
];

export function esActivo(href: string, rutaActual: string): boolean {
  
  if (href === "/") return rutaActual === "/";

  let esCamiseta = false;
  let esBalon = false;

  
  for (let i = 0; i < productos.length; i++) {
    const p = productos[i];

    
    if (
      rutaActual === "/producto/" + p.id ||
      rutaActual === "/producto/" + p.id + "/"
    ) {
      if (
        p.categoriaSlug === "balon-ligas" ||
        p.categoriaSlug === "balon-champions" ||
        p.categoriaSlug === "balon-mundial"
      ) {
        esBalon = true;
      } else {
        esCamiseta = true;
      }
    }
  }

  
  if (href === "/camisetas") {
    return (
      rutaActual.startsWith("/camisetas") ||
      rutaActual.startsWith("/categoria/la-liga") ||
      rutaActual.startsWith("/categoria/premier-league") ||
      rutaActual.startsWith("/categoria/serie-a") ||
      rutaActual.startsWith("/categoria/bundesliga") ||
      rutaActual.startsWith("/categoria/ligue-1") ||
      rutaActual.startsWith("/categoria/liga-pro") ||
      esCamiseta
    );
  }

  
  if (href === "/balones") {
    return (
      rutaActual.startsWith("/balones") ||
      rutaActual.startsWith("/categoria/balon-ligas") ||
      rutaActual.startsWith("/categoria/balon-champions") ||
      rutaActual.startsWith("/categoria/balon-mundial") ||
      esBalon
    );
  }

  return rutaActual.startsWith(href);
}