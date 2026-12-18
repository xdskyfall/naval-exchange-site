/* Builds the contents of each data file from the current data (used by "Save changes to site files") */
NEX.bakeFiles = function (D) {
  const j = o => JSON.stringify(o).replace(/<\//g, "<\\/");
  const head = "window.NEX=window.NEX||{data:{}};\n";
  return {
    "uniforms.js": head + "NEX.data.uniforms={categories:" + j(D.uniforms.categories) + ",rules:" + j(D.uniforms.rules) + "};\n",
    "awards.js": head + "// Row: [rank, section, award, type, awardedBy, previewUrl]\nNEX.data.awards=" + j(D.awards) + ";\n",
    "devices.js": head + "// Row: [device, type, previewUrl]\nNEX.data.devices=" + j(D.devices) + ";\n",
    "badges.js": head + "// Row: [badge, awardedBy, previewUrl]\nNEX.data.badges=" + j(D.badges) + ";\n",
    "prices.js": head + "// Row: [uniform, priceInRobux, available(1/0)]\nNEX.data.prices=" + j(D.prices) + ";\n",
    "staff.js": head + "NEX.data.staffSections = " + j(D.staffSections) + ";\nNEX.data.staff = [\n  " + D.staff.map(j).join(",\n  ") + "\n];\n"
  };
};
