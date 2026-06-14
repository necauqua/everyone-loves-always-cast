import { MOD_ID } from "$mod";
import nxml from "@noita-ts/nxml";

for (const xml of nxml.edit_file("data/entities/base_wand_pickup.xml")) {
  xml.create_child("LuaComponent", {
    _enabled: true,
    _tags: "enabled_in_world,enabled_in_hand,enabled_in_inventory",
    script_source_file: `mods/${MOD_ID}/wand_init.lua`,
    execute_every_n_frame: 2, // run just after the gun_procedural scripts
    remove_after_executed: true,
  });
}
