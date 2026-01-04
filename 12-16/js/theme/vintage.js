
(function (root, factory) {
    if (typeof define === 'function' && define.amd) {
        // AMD. Register as an anonymous module.
        define(['exports', 'echarts'], factory);
    } else if (typeof exports === 'object' && typeof exports.nodeName !== 'string') {
        // CommonJS
        factory(exports, require('echarts'));
    } else {
        // Browser globals
        factory({}, root.echarts);
    }
}(this, function (exports, echarts) {
    var log = function (msg) {
        if (typeof console !== 'undefined') {
            console && console.error && console.error(msg);
        }
    };
    if (!echarts) {
        log('ECharts is not Loaded');
        return;
    }

    var colorPalette = ['#d87c7c', '#919e8b', '#d7ab82', '#6e7074', '#61a0a8', '#efa18d', '#787464', '#cc7e63', '#724e58', '#4b565b'];

    var theme = {
        color: colorPalette,

        backgroundColor: '#fef8ef',
        graph: {
            color: colorPalette
        },
        tooltip: {
            backgroundColor: 'rgba(250,250,250,0.8)',
            axisPointer: {
                type: 'line',
                lineStyle: {
                    color: '#ccc',
                    width: 1
                },
                crossStyle: {
                    color: '#ccc',
                    width: 1
                },
                shadowStyle: {
                    color: 'rgba(200,200,200,0.2)'
                }
            },
            textStyle: {
                color: '#333'
            }
        },
        title: {
            textStyle: {
                color: '#333'
            }
        },
        legend: {
            textStyle: {
                color: '#333'
            }
        },
        grid: {
            axisPointer: {
                lineStyle: {
                    color: '#ccc',
                    width: 1
                },
                crossStyle: {
                    color: '#ccc',
                    width: 1
                },
                shadowStyle: {
                    color: 'rgba(200,200,200,0.2)'
                }
            }
        },
        textStyle: {
            fontFamily: '微软雅黑, Arial, Verdana, sans-serif'
        }
    };

    echarts.registerTheme('vintage', theme);
}));
