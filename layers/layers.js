var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });

        var lyr_YandexSatellite_1 = new ol.layer.Tile({
            'title': 'Yandex Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="">Yandex Satellite</a>',
                url: 'https://core-sat.maps.yandex.net/tiles?l=sat&v=3.1025.0&x={x}&y={y}&z={z}&scale=1&lang=ru_RU'
            })
        });
var format_lab1building_house_2 = new ol.format.GeoJSON();
var features_lab1building_house_2 = format_lab1building_house_2.readFeatures(json_lab1building_house_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_lab1building_house_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_lab1building_house_2.addFeatures(features_lab1building_house_2);
var lyr_lab1building_house_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_lab1building_house_2, 
                style: style_lab1building_house_2,
                popuplayertitle: 'lab1 — building_house',
                interactive: false,
                title: '<img src="styles/legend/lab1building_house_2.png" /> lab1 — building_house'
            });
var format_lab1highway_3 = new ol.format.GeoJSON();
var features_lab1highway_3 = format_lab1highway_3.readFeatures(json_lab1highway_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_lab1highway_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_lab1highway_3.addFeatures(features_lab1highway_3);
var lyr_lab1highway_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_lab1highway_3, 
                style: style_lab1highway_3,
                popuplayertitle: 'lab1 — highway',
                interactive: false,
                title: '<img src="styles/legend/lab1highway_3.png" /> lab1 — highway'
            });

lyr_OSMStandard_0.setVisible(true);lyr_YandexSatellite_1.setVisible(true);lyr_lab1building_house_2.setVisible(true);lyr_lab1highway_3.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_YandexSatellite_1,lyr_lab1building_house_2,lyr_lab1highway_3];
lyr_lab1building_house_2.set('fieldAliases', {'fid': 'fid', 'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'building': 'building', 'addr:street': 'addr:street', 'addr:postcode': 'addr:postcode', 'addr:housenumber': 'addr:housenumber', 'addr:city': 'addr:city', 'address': 'address', });
lyr_lab1highway_3.set('fieldAliases', {'fid': 'fid', 'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'highway': 'highway', 'footway': 'footway', 'ref': 'ref', 'old_ref': 'old_ref', 'oneway': 'oneway', 'surface': 'surface', 'smoothness': 'smoothness', 'layer': 'layer', 'foot': 'foot', 'bridge': 'bridge', 'bicycle': 'bicycle', 'access': 'access', 'name': 'name', });
lyr_lab1building_house_2.set('fieldImages', {'fid': '', 'full_id': '', 'osm_id': '', 'osm_type': '', 'building': '', 'addr:street': '', 'addr:postcode': '', 'addr:housenumber': '', 'addr:city': '', 'address': '', });
lyr_lab1highway_3.set('fieldImages', {'fid': 'TextEdit', 'full_id': 'TextEdit', 'osm_id': 'TextEdit', 'osm_type': 'TextEdit', 'highway': 'TextEdit', 'footway': 'TextEdit', 'ref': 'TextEdit', 'old_ref': 'TextEdit', 'oneway': 'TextEdit', 'surface': 'TextEdit', 'smoothness': 'TextEdit', 'layer': 'TextEdit', 'foot': 'TextEdit', 'bridge': 'TextEdit', 'bicycle': 'TextEdit', 'access': 'TextEdit', 'name': 'TextEdit', });
lyr_lab1building_house_2.set('fieldLabels', {'fid': 'no label', 'full_id': 'no label', 'osm_id': 'no label', 'osm_type': 'no label', 'building': 'no label', 'addr:street': 'no label', 'addr:postcode': 'no label', 'addr:housenumber': 'no label', 'addr:city': 'no label', 'address': 'no label', });
lyr_lab1highway_3.set('fieldLabels', {'fid': 'no label', 'full_id': 'no label', 'osm_id': 'no label', 'osm_type': 'no label', 'highway': 'no label', 'footway': 'no label', 'ref': 'no label', 'old_ref': 'no label', 'oneway': 'no label', 'surface': 'no label', 'smoothness': 'no label', 'layer': 'no label', 'foot': 'no label', 'bridge': 'no label', 'bicycle': 'no label', 'access': 'no label', 'name': 'no label', });
lyr_lab1highway_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});