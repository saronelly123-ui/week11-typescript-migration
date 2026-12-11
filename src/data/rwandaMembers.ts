import type { User } from "../types/user.types";
const femaleNames: ReadonlyArray<readonly [string, string]> = [
["Aline","Uwase"],["Diane","Mukamana"],["Clarisse","Ingabire"],["Chantal","Mutesi"],["Jeannette","Niyonsaba"],["Grace","Uwamahoro"],["Alice","Mukeshimana"],["Divine","Iradukunda"],["Sandrine","Nyirahabimana"],["Ange","Nkurunziza"],["Claudine","Umutoni"],["Olive","Nyiransabimana"],["Josiane","Uwimana"],["Fabiola","Mugisha"],["Emeline","Mukamwiza"],["Esperance","Uwera"],["Liliane","Nshimiyimana"],["Bella","Ishimwe"],["Carine","Munyaneza"],["Solange","Kankindi"],["Mireille","Niyitegeka"],["Odette","Mukandayisenga"],["Esther","Ufitinema"],["Yvonne","Nyirangarama"]];
const maleNames: ReadonlyArray<readonly [string, string]> = [
["Jean","Claude"],["Eric","Ndayisaba"],["Patrick","Habimana"],["Emmanuel","Mugisha"],["Kevin","Niyonzima"],["Samuel","Bizimana"],["David","Nsengimana"],["Olivier","Hakizimana"],["Fabrice","Iradukunda"],["Alexis","Rukundo"],["Theogene","Nshimiyimana"],["Claude","Manzi"],["Eric","Nkurunziza"],["Jean","Baptiste"],["Didier","Munyaneza"],["Pacifique","Twagirayezu"],["Aimable","Uwitonze"],["Christian","Mbarushimana"],["Benjamin","Rugamba"],["Felix","Niyigena"],["Joseph","Karangwa"],["Bernard","Mugabo"],["Alain","Gatera"],["Robert","Nsabimana"]];
const companies: readonly string[] = ["Irembo Ltd","Bank of Kigali","MTN Rwanda","RwandAir","Inyange Industries","BK TecHouse","Rwanda Mountain Tea","Cogebanque","Access Bank Rwanda","Equity Bank Rwanda","Bralirwa","Kigali Marriott Hotel","Makuza Peace Plaza","Rwanda Trading Company","Airtel Rwanda","Crystal Ventures","Rwanda Development Board","Akagera Business Group","Norrsken Kigali","Kigali Farms","Moshions","Ampersand","Zipline Rwanda","Rwanda Biomedical Centre"];
const slug = (value: string): string => value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, ".");
export function localizeMember(user: User): User {
  const names = user.gender === "female" ? femaleNames : maleNames;
  const index = (user.id - 1) % names.length;
  const [firstName, lastName] = names[index] ?? [user.firstName, user.lastName];
  const company = companies[(user.id - 1) % companies.length] ?? user.company.name;
  const suffix = String(user.id).padStart(3, "0");
  return { ...user, firstName, lastName, email: `${slug(firstName)}.${slug(lastName)}${suffix}@abanyamuryango.rw`, phone: `+250 78${String((user.id * 137) % 10000000).padStart(7, "0")}`, company: { ...user.company, name: company } };
}
