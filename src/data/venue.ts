const street = "Calle 13 N.º 4867, Berazategui";
const region = "Buenos Aires, Argentina";

export const venue: {
  name: string;
  street: string;
  region: string;
  hours: string;
  instagram: string;
  whatsappNumber: string | null;
  directionsUrl: string;
} = {
  name: "La Pirca",
  street,
  region,
  hours: "Horarios a confirmar.",
  instagram: "_lapirca",
  whatsappNumber: null,
  directionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${street}, ${region}`)}`,
};
