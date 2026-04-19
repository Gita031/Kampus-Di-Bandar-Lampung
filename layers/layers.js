var wms_layers = [];


        var lyr_GoogleHybrid_0 = new ol.layer.Tile({
            'title': 'Google Hybrid',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var format_SHP_Kota_Bandar_Lampung_1 = new ol.format.GeoJSON();
var features_SHP_Kota_Bandar_Lampung_1 = format_SHP_Kota_Bandar_Lampung_1.readFeatures(json_SHP_Kota_Bandar_Lampung_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SHP_Kota_Bandar_Lampung_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SHP_Kota_Bandar_Lampung_1.addFeatures(features_SHP_Kota_Bandar_Lampung_1);
var lyr_SHP_Kota_Bandar_Lampung_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SHP_Kota_Bandar_Lampung_1, 
                style: style_SHP_Kota_Bandar_Lampung_1,
                popuplayertitle: 'SHP_Kota_Bandar_Lampung',
                interactive: true,
                title: '<img src="styles/legend/SHP_Kota_Bandar_Lampung_1.png" /> SHP_Kota_Bandar_Lampung'
            });
var format_Kampus_2 = new ol.format.GeoJSON();
var features_Kampus_2 = format_Kampus_2.readFeatures(json_Kampus_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Kampus_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Kampus_2.addFeatures(features_Kampus_2);
var lyr_Kampus_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Kampus_2, 
                style: style_Kampus_2,
                popuplayertitle: 'Kampus',
                interactive: true,
                title: '<img src="styles/legend/Kampus_2.png" /> Kampus'
            });

lyr_GoogleHybrid_0.setVisible(true);lyr_SHP_Kota_Bandar_Lampung_1.setVisible(true);lyr_Kampus_2.setVisible(true);
var layersList = [lyr_GoogleHybrid_0,lyr_SHP_Kota_Bandar_Lampung_1,lyr_Kampus_2];
lyr_SHP_Kota_Bandar_Lampung_1.set('fieldAliases', {'KAB_KOTA': 'KAB_KOTA', });
lyr_Kampus_2.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', 'Deskripsi': 'Deskripsi', 'Biaya': 'Biaya', 'Jam': 'Jam', 'Foto': 'Foto', });
lyr_SHP_Kota_Bandar_Lampung_1.set('fieldImages', {'KAB_KOTA': 'TextEdit', });
lyr_Kampus_2.set('fieldImages', {'id': 'TextEdit', 'Nama': 'TextEdit', 'Deskripsi': 'TextEdit', 'Biaya': 'TextEdit', 'Jam': 'TextEdit', 'Foto': 'ExternalResource', });
lyr_SHP_Kota_Bandar_Lampung_1.set('fieldLabels', {'KAB_KOTA': 'no label', });
lyr_Kampus_2.set('fieldLabels', {'id': 'inline label - always visible', 'Nama': 'inline label - always visible', 'Deskripsi': 'inline label - always visible', 'Biaya': 'inline label - always visible', 'Jam': 'inline label - always visible', 'Foto': 'inline label - always visible', });
lyr_Kampus_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});