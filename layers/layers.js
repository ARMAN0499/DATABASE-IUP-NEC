var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_WIUP100126_1 = new ol.format.GeoJSON();
var features_WIUP100126_1 = format_WIUP100126_1.readFeatures(json_WIUP100126_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_WIUP100126_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_WIUP100126_1.addFeatures(features_WIUP100126_1);
var lyr_WIUP100126_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_WIUP100126_1, 
                style: style_WIUP100126_1,
                popuplayertitle: 'WIUP 100126',
                interactive: true,
                title: '<img src="styles/legend/WIUP100126_1.png" /> WIUP 100126'
            });

lyr_GoogleSatellite_0.setVisible(true);lyr_WIUP100126_1.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_WIUP100126_1];
lyr_WIUP100126_1.set('fieldAliases', {'objectid': 'objectid', 'pulau': 'pulau', 'pejabat': 'pejabat', 'id_prov': 'id_prov', 'nama_prov': 'nama_prov', 'id_kab': 'id_kab', 'nama_kab': 'nama_kab', 'jenis_izin': 'jenis_izin', 'badan_usah': 'badan_usah', 'nama_usaha': 'nama_usaha', 'kode_wiup': 'kode_wiup', 'sk_iup': 'sk_iup', 'tgl_berlak': 'tgl_berlak', 'tgl_akhir': 'tgl_akhir', 'kegiatan': 'kegiatan', 'luas_sk': 'luas_sk', 'komoditas': 'komoditas', 'kode_golon': 'kode_golon', 'kode_jnsko': 'kode_jnsko', 'cnc': 'cnc', 'generasi': 'generasi', 'kode_wil': 'kode_wil', 'lokasi': 'lokasi', });
lyr_WIUP100126_1.set('fieldImages', {'objectid': '', 'pulau': '', 'pejabat': '', 'id_prov': '', 'nama_prov': '', 'id_kab': '', 'nama_kab': '', 'jenis_izin': '', 'badan_usah': '', 'nama_usaha': '', 'kode_wiup': '', 'sk_iup': '', 'tgl_berlak': '', 'tgl_akhir': '', 'kegiatan': '', 'luas_sk': '', 'komoditas': '', 'kode_golon': '', 'kode_jnsko': '', 'cnc': '', 'generasi': '', 'kode_wil': '', 'lokasi': '', });
lyr_WIUP100126_1.set('fieldLabels', {'objectid': 'hidden field', 'pulau': 'hidden field', 'pejabat': 'hidden field', 'id_prov': 'hidden field', 'nama_prov': 'no label', 'id_kab': 'hidden field', 'nama_kab': 'no label', 'jenis_izin': 'no label', 'badan_usah': 'no label', 'nama_usaha': 'no label', 'kode_wiup': 'hidden field', 'sk_iup': 'hidden field', 'tgl_berlak': 'no label', 'tgl_akhir': 'no label', 'kegiatan': 'no label', 'luas_sk': 'no label', 'komoditas': 'no label', 'kode_golon': 'hidden field', 'kode_jnsko': 'hidden field', 'cnc': 'hidden field', 'generasi': 'hidden field', 'kode_wil': 'hidden field', 'lokasi': 'hidden field', });
lyr_WIUP100126_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});