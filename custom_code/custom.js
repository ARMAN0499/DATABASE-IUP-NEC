
/* ==========================================
   MINING GIS PORTAL
   FEATURE INFORMATION SIDEBAR
========================================== */

(function () {

    function initFeatureInformation() {

        if (typeof map === "undefined" || !map) {
            console.error("OpenLayers map tidak ditemukan.");
            return;
        }

        const placeholder =
            document.getElementById("feature-placeholder");

        const details =
            document.getElementById("feature-details");

        const title =
            document.getElementById("feature-title");

        const attributes =
            document.getElementById("feature-attributes");

        const mapStatus =
            document.getElementById("map-status");


        // ----------------------------------
        // MENENTUKAN JUDUL FITUR
        // ----------------------------------

        function getFeatureName(properties) {

            const candidates = [
                "NAMA_PERUSAHAAN",
                "nama_perusahaan",
                "NAMA_WIUP",
                "nama_wiup",
                "NAMA",
                "nama",
                "COMPANY",
                "company",
                "NO_IUP",
                "no_iup",
                "KODE"
            ];

            for (const key of candidates) {

                if (
                    properties[key] !== undefined &&
                    properties[key] !== null &&
                    properties[key] !== ""
                ) {
                    return String(properties[key]);
                }

            }

            return "WIUP Information";
        }


        // ----------------------------------
        // FORMAT NILAI ATRIBUT
        // ----------------------------------

        function formatValue(value) {

            if (
                value === null ||
                value === undefined ||
                value === ""
            ) {
                return "-";
            }

            if (typeof value === "object") {
                return JSON.stringify(value);
            }

            return String(value);
        }


        // ----------------------------------
        // MENAMPILKAN INFORMASI DI SIDEBAR
        // ----------------------------------

        function showFeatureInformation(feature) {

            const properties = feature.getProperties();

            // Reset atribut sebelumnya
            attributes.replaceChildren();

            // Judul informasi
            title.textContent = getFeatureName(properties);

            // Tampilkan semua atribut
            Object.keys(properties).forEach(function (key) {

                // Abaikan geometry
                if (key.toLowerCase() === "geometry") {
                    return;
                }

                const row = document.createElement("div");
                row.className = "attribute-row";

                const label = document.createElement("div");
                label.className = "attribute-key";
                label.textContent = key;

                const value = document.createElement("div");
                value.className = "attribute-value";
                value.textContent = formatValue(properties[key]);

                row.appendChild(label);
                row.appendChild(value);

                attributes.appendChild(row);

            });

            // Ganti placeholder dengan informasi
            placeholder.hidden = true;
            details.hidden = false;

            mapStatus.textContent = "WIUP selected";

        }


        // ----------------------------------
        // RESET SIDEBAR
        // ----------------------------------

        function resetFeatureInformation() {

            placeholder.hidden = false;
            details.hidden = true;

            attributes.replaceChildren();

            mapStatus.textContent = "Ready";

        }


        // ----------------------------------
        // EVENT KLIK PADA PETA
        // ----------------------------------

        map.on("singleclick", function (evt) {

            let selectedFeature = null;

            map.forEachFeatureAtPixel(
                evt.pixel,

                function (feature, layer) {

                    selectedFeature = feature;

                    return true;

                },

                {
                    hitTolerance: 6
                }
            );

            if (selectedFeature) {

                showFeatureInformation(selectedFeature);

            } else {

                resetFeatureInformation();

            }

        });


        console.log(
            "Feature Information Sidebar berhasil diaktifkan."
        );

    }


    // ----------------------------------
    // INITIALIZATION
    // ----------------------------------

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            initFeatureInformation
        );

    } else {

        initFeatureInformation();

    }

})();
