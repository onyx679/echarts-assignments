// 第一个图表配置 - 用户浏览量折线图
(function () {
    var myChart = echarts.init(document.getElementById('main'));
    
    var option = {
        title: {
            text: '用户的浏览量(单位:次)',
            left: 'center',
            textStyle: {
                color: 'rgba(117, 156, 220, 1)'
            }
        },
        tooltip: {
            trigger: 'axis'
        },
        legend: {
            data: ['浏览量']
        },
        xAxis: {
            type: 'category',
            data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
        },
        yAxis: {
            type: 'value'
        },
        series: [{
            name: '浏览量',
            type: 'line',
            data: [820, 932, 901, 934, 1290, 1330, 1320],
            smooth: true,
            itemStyle: {
                color: '#4CAF50'
            }
        }]
    };
    
    myChart.setOption(option);
    
    window.addEventListener('resize', function() {
        myChart.resize();
    });
})();

// 第二个图表配置 - 堆叠柱状图
(function () {
    var myChart = echarts.init(document.getElementById('bar'));
    
    var option = {
        grid: {
            top: '15%',
            left: '3%',
            right: '4%',
            bottom: '8%',
            containLabel: true
        },
        tooltip: {
            trigger: 'axis',
            axisPointer: {
                type: 'shadow'
            }
        },
        legend: {
            top: '5%',
            left: 'center',
            itemGap: 15,
            textStyle: {
                fontSize: 10
            },
            orient: 'horizontal',
            type: 'scroll'
        },
        xAxis: [
            {
                type: 'category',
                data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                name: '星期',
                nameLocation: 'middle',
                nameGap: 15,
                axisLabel: {
                    interval: 0,
                    rotate: 0,
                    fontSize: 10,
                    margin: 8
                }
            }
        ],
        yAxis: [
            {
                type: 'value',
                name: '数值',
                nameLocation: 'middle',
                nameGap: 20,
                axisLabel: {
                    fontSize: 10,
                    margin: 8
                }
            }
        ],
        series: [
            {
                name: 'Direct',
                type: 'bar',
                emphasis: {
                    focus: 'series'
                },
                data: [320, 332, 301, 334, 390, 330, 320]
            },
            {
                name: 'Email',
                type: 'bar',
                stack: 'Ad',
                emphasis: {
                    focus: 'series'
                },
                data: [120, 132, 101, 134, 90, 230, 210]
            },
            {
                name: 'Union Ads',
                type: 'bar',
                stack: 'Ad',
                emphasis: {
                    focus: 'series'
                },
                data: [220, 182, 191, 234, 290, 330, 310]
            },
            {
                name: 'Video Ads',
                type: 'bar',
                stack: 'Ad',
                emphasis: {
                    focus: 'series'
                },
                data: [150, 232, 201, 154, 190, 330, 410]
            },
            {
                name: 'Search Engine',
                type: 'bar',
                data: [862, 1018, 964, 1026, 1679, 1600, 1570],
                emphasis: {
                    focus: 'series'
                },
                markLine: {
                    lineStyle: {
                        type: 'dashed'
                    },
                    data: [[{ type: 'min' }, { type: 'max' }]]
                }
            },
            {
                name: 'Baidu',
                type: 'bar',
                barWidth: 5,
                stack: 'Search Engine',
                emphasis: {
                    focus: 'series'
                },
                data: [620, 732, 701, 734, 1090, 1130, 1120]
            },
            {
                name: 'Google',
                type: 'bar',
                stack: 'Search Engine',
                emphasis: {
                    focus: 'series'
                },
                data: [120, 132, 101, 134, 290, 230, 220]
            },
            {
                name: 'Bing',
                type: 'bar',
                stack: 'Search Engine',
                emphasis: {
                    focus: 'series'
                },
                data: [60, 72, 71, 74, 190, 130, 110]
            },
            {
                name: 'Others',
                type: 'bar',
                stack: 'Search Engine',
                emphasis: {
                    focus: 'series'
                },
                data: [62, 82, 91, 84, 109, 110, 120]
            }
        ]
    };
    
    myChart.setOption(option);
    
    window.addEventListener('resize', function() {
        myChart.resize();
    });
})();

// 第三个图表配置 - 最近一周用户浏览量折线图（包含标签、标注等元素）
(function () {
    var myChart = echarts.init(document.querySelector('.line'));
    
    var option = {
        title: {
            text: '最近一周内用户浏览量',
            left: 'center',
            textStyle: {
                fontSize: 14
            }
        },
        tooltip: {
            trigger: 'axis',
            formatter: function(params) {
                var param = params[0];
                return param.name + '<br/>' + 
                       param.marker + param.seriesName + ': ' + 
                       param.value.toLocaleString() + ' 次';
            }
        },
        xAxis: {
            type: 'category',
            data: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'],
            boundaryGap: false,
            name: '星期',
            nameLocation: 'end',
            nameGap: 5,
            nameTextStyle: {
                fontSize: 12,
                align: 'left',
                padding: [0, 0, 0, 10]
            }
        },
        yAxis: {
            type: 'value',
            name: '浏览量（次）',
            axisLabel: {
                formatter: '{value}'
            }
        },
        series: [{
            name: '浏览量',
            type: 'line',
            data: [20000, 22000, 25000, 20000, 28000, 24700, 20000],
            smooth: false,
            itemStyle: {
                color: '#2E5090'
            },
            lineStyle: {
                color: '#2E5090',
                width: 2
            },
            symbolSize: 8,
            // 显示数据标签
            label: {
                show: true,
                position: 'top',
                formatter: '{c}',
                fontSize: 11,
                color: '#2E5090'
            },
            // 标线：平均值
            markLine: {
                silent: false,
                lineStyle: {
                    type: 'dashed',
                    color: '#2E5090',
                    width: 1
                },
                label: {
                    show: true,
                    position: 'end',
                    formatter: '平均值',
                    fontSize: 10,
                    color: '#666'
                },
                data: [
                    { type: 'average', name: '平均值' }
                ]
            },
            // 标域：标注周五到周六的高峰期
            markArea: {
                silent: true,
                itemStyle: {
                    color: 'rgba(200, 200, 220, 0.2)'
                },
                data: [
                    [
                        {
                            name: '高峰期',
                            xAxis: '周五'
                        },
                        {
                            xAxis: '周六'
                        }
                    ]
                ]
            }
        }]
    };
    
    myChart.setOption(option);
    
    window.addEventListener('resize', function() {
        myChart.resize();
    });
})();

// 第四个图表配置 - 某大学三大学院专业分布嵌套饼图
(function () {
    var myChart = echarts.init(document.getElementById('pie'));
    
    var option = {
        title: {
            text: '某大学三大学院的专业分布',
            left: 'center',
            textStyle: {
                fontSize: 16,
                fontWeight: 'bold',
                color: '#333'
            }
        },
        tooltip: {
            trigger: 'item',
            formatter: function(params) {
                if (params.seriesName === '学院') {
                    return params.name + '<br/>' + 
                           params.marker + '总人数: ' + params.value + '人<br/>' +
                           '占比: ' + params.percent + '%';
                } else {
                    return params.name + '<br/>' + 
                           params.marker + '人数: ' + params.value + '人<br/>' +
                           '占比: ' + params.percent + '%';
                }
            }
        },
        legend: {
            orient: 'vertical',
            left: 'left',
            top: 'middle',
            itemWidth: 12,
            itemHeight: 12,
            textStyle: {
                fontSize: 11
            },
            data: [
                '计算机学院', '大数据学院', '财金学院',
                '软件技术', '移动应用开发', '大数据技术与应用',
                '移动互联应用技术', '云计算技术与应用',
                '投资与理财', '财务管理'
            ]
        },
        series: [
            // 内层饼图 - 显示三大学院
            {
                name: '学院',
                type: 'pie',
                selectedMode: 'single',
                radius: [0, '30%'],
                label: {
                    position: 'inner',
                    fontSize: 12,
                    formatter: '{b}\n{c}人'
                },
                labelLine: {
                    show: false
                },
                itemStyle: {
                    borderRadius: 5,
                    borderColor: '#fff',
                    borderWidth: 2
                },
                data: [
                    { value: 1200, name: '计算机学院', itemStyle: { color: '#FF6B6B' } },
                    { value: 900, name: '大数据学院', itemStyle: { color: '#4ECDC4' } },
                    { value: 600, name: '财金学院', itemStyle: { color: '#45B7D1' } }
                ]
            },
            // 外层饼图 - 显示各专业详情
            {
                name: '专业',
                type: 'pie',
                radius: ['40%', '75%'],
                labelLine: {
                    length: 30,
                    length2: 10
                },
                label: {
                    fontSize: 11,
                    formatter: '{b}\n{c}人'
                },
                itemStyle: {
                    borderRadius: 3,
                    borderColor: '#fff',
                    borderWidth: 1
                },
                data: [
                    // 计算机学院专业
                    { value: 800, name: '软件技术', itemStyle: { color: '#FFB3B3' } },
                    { value: 400, name: '移动应用开发', itemStyle: { color: '#FF8A8A' } },
                    { value: 400, name: '大数据技术与应用', itemStyle: { color: '#FF7373' } },
                    // 大数据学院专业  
                    { value: 300, name: '移动互联应用技术', itemStyle: { color: '#7FDDDC' } },
                    { value: 200, name: '云计算技术与应用', itemStyle: { color: '#66D9D8' } },
                    // 财金学院专业
                    { value: 400, name: '投资与理财', itemStyle: { color: '#7BC8E0' } },
                    { value: 200, name: '财务管理', itemStyle: { color: '#6BB6D6' } }
                ]
            }
        ]
    };
    
    myChart.setOption(option);
    
    window.addEventListener('resize', function() {
        myChart.resize();
    });
})();

