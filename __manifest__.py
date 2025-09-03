{
    'name': "Product Name Overlay",
    'version': '18.0.0.0',
    'depends': ['website_sale'],  
    'data': [
        'views/product_overlay.xml',
    ],
    'assets': {
        'web.assets_frontend': [
            'overlay/static/src/overlay_live.js',
        ]
    },
    'installable': True,
    'application': True,
}
