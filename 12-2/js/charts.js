// 第一个图表配置 - 用户浏览量折线图
(function () {
    // 初始化折线图实例并绑定主容器，负责呈现整周访问趋势
    var myChart = echarts.init(document.getElementById('main'));

    // 配置项：包含标题、交互提示、类目轴与折线数据
    var option = {
        title: {
            text: '用户的浏览量(单位:次)',
            left: 'center',
            textStyle: {
                color: 'rgba(117, 156, 220, 1)'
            }
        },
        // 鼠标悬停时按轴触发提示，方便对比同一时间点的值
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
        // 单条折线展示每一天的访问量，使用平滑曲线凸显整体趋势
        series: [{
            name: '浏览量',
            type: 'line',
            data: [820, 932, 901, 934, 1290, 1330, 1320],
            smooth: true,
            itemStyle: {
                color: '#4CAF50',
                borderRadius: 6
            },
            symbolSize: 8,
            label: {
                show: true,
                position: 'top',
                formatter: '{c}',
                fontSize: 10,
                color: '#4CAF50',
                fontWeight: 'bold'
            }
        }]
    };

    myChart.setOption(option);

    // 监听窗口变化保持图表自适应
    window.addEventListener('resize', function () {
        myChart.resize();
    });
})();

// 第九个图表配置 - 销售经理能力考核雷达图
(function () {
    // 雷达图实例：展示各经理在多项指标下的能力评分
    var myChart = echarts.init(document.getElementById('radar'));

    // 定义 6 个能力维度及其满分，确保雷达面积可对齐
    var indicators = [
        { name: '沟通能力', max: 100 },
        { name: '市场分析', max: 100 },
        { name: '团队管理', max: 100 },
        { name: '目标达成', max: 100 },
        { name: '客户满意', max: 100 },
        { name: '创新能力', max: 100 }
    ];

    // 各销售经理的综合成绩，value 数组顺序与 indicators 一一对应
    var managerScores = [
        { name: '销售经理A', value: [85, 78, 88, 92, 90, 75] },
        { name: '销售经理B', value: [72, 82, 80, 86, 84, 88] },
        { name: '销售经理C', value: [90, 70, 76, 80, 85, 82] }
    ];

    var option = {
        title: {
            text: '销售经理能力考核结果',
            left: 'center',
            top: '2%'
        },
        tooltip: {
            trigger: 'item',
            formatter: function (params) {
                // 自定义提示内容，直观列出每个指标的得分
                return params.seriesName + '<br/>' + params.marker + params.name + ': ' + params.value.join('，');
            }
        },
        legend: {
            top: '10%',
            left: 'center',
            orient: 'horizontal'
        },
        radar: {
            indicator: indicators,
            axisName: {
                color: '#333'
            },
            axisLine: {
                lineStyle: {
                    color: '#bbb'
                }
            },
            splitLine: {
                lineStyle: {
                    color: '#ddd'
                }
            },
            splitArea: {
                areaStyle: {
                    color: ['#fff', '#f7f7f7']
                }
            },
            shape: 'polygon',
            center: ['50%', '58%'],
            radius: '62%'
        },
        series: [
            {
                name: '销售经理能力',
                type: 'radar',
                data: managerScores,
                areaStyle: { opacity: 0.15 },
                symbolSize: 6
            }
        ]
    };

    myChart.setOption(option);

    window.addEventListener('resize', function () {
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
                itemStyle: {
                    borderRadius: [6, 6, 0, 0],
                    borderWidth: 1,
                    borderColor: '#fff'
                },
                label: {
                    show: true,
                    position: 'inside',
                    formatter: '{c}',
                    fontSize: 9,
                    color: '#fff',
                    fontWeight: 'bold'
                },
                data: [320, 332, 301, 334, 390, 330, 320],
                barMaxWidth: 40
            },
            {
                name: 'Email',
                type: 'bar',
                stack: 'Ad',
                emphasis: {
                    focus: 'series'
                },
                itemStyle: {
                    borderRadius: [0, 0, 0, 0],
                    borderWidth: 1,
                    borderColor: '#fff'
                },
                label: {
                    show: true,
                    position: 'inside',
                    formatter: '{c}',
                    fontSize: 9,
                    color: '#fff',
                    fontWeight: 'bold'
                },
                data: [120, 132, 101, 134, 90, 230, 210],
                barMaxWidth: 40
            },
            {
                name: 'Union Ads',
                type: 'bar',
                stack: 'Ad',
                emphasis: {
                    focus: 'series'
                },
                itemStyle: {
                    borderRadius: [0, 0, 0, 0],
                    borderWidth: 1,
                    borderColor: '#fff'
                },
                label: {
                    show: true,
                    position: 'inside',
                    formatter: '{c}',
                    fontSize: 9,
                    color: '#fff',
                    fontWeight: 'bold'
                },
                data: [220, 182, 191, 234, 290, 330, 310],
                barMaxWidth: 40
            },
            {
                name: 'Video Ads',
                type: 'bar',
                stack: 'Ad',
                emphasis: {
                    focus: 'series'
                },
                itemStyle: {
                    borderRadius: [6, 6, 0, 0],
                    borderWidth: 1,
                    borderColor: '#fff'
                },
                label: {
                    show: true,
                    position: 'inside',
                    formatter: '{c}',
                    fontSize: 9,
                    color: '#fff',
                    fontWeight: 'bold'
                },
                data: [150, 232, 201, 154, 190, 330, 410],
                barMaxWidth: 40
            },
            {
                name: 'Search Engine',
                type: 'bar',
                data: [862, 1018, 964, 1026, 1679, 1600, 1570],
                emphasis: {
                    focus: 'series'
                },
                itemStyle: {
                    borderRadius: [6, 6, 0, 0],
                    borderWidth: 1,
                    borderColor: '#fff'
                },
                label: {
                    show: true,
                    position: 'inside',
                    formatter: '{c}',
                    fontSize: 9,
                    color: '#fff',
                    fontWeight: 'bold'
                },
                barMaxWidth: 40,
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
                stack: 'Search Engine',
                emphasis: {
                    focus: 'series'
                },
                itemStyle: {
                    borderRadius: [0, 0, 0, 0],
                    borderWidth: 1,
                    borderColor: '#fff'
                },
                label: {
                    show: true,
                    position: 'inside',
                    formatter: '{c}',
                    fontSize: 9,
                    color: '#fff',
                    fontWeight: 'bold'
                },
                data: [620, 732, 701, 734, 1090, 1130, 1120],
                barMaxWidth: 40
            },
            {
                name: 'Google',
                type: 'bar',
                stack: 'Search Engine',
                emphasis: {
                    focus: 'series'
                },
                itemStyle: {
                    borderRadius: [0, 0, 0, 0],
                    borderWidth: 1,
                    borderColor: '#fff'
                },
                label: {
                    show: true,
                    position: 'inside',
                    formatter: '{c}',
                    fontSize: 9,
                    color: '#fff',
                    fontWeight: 'bold'
                },
                data: [120, 132, 101, 134, 290, 230, 220],
                barMaxWidth: 40
            },
            {
                name: 'Bing',
                type: 'bar',
                stack: 'Search Engine',
                emphasis: {
                    focus: 'series'
                },
                itemStyle: {
                    borderRadius: [0, 0, 0, 0],
                    borderWidth: 1,
                    borderColor: '#fff'
                },
                label: {
                    show: true,
                    position: 'inside',
                    formatter: '{c}',
                    fontSize: 9,
                    color: '#fff',
                    fontWeight: 'bold'
                },
                data: [60, 72, 71, 74, 190, 130, 110],
                barMaxWidth: 40
            },
            {
                name: 'Others',
                type: 'bar',
                stack: 'Search Engine',
                emphasis: {
                    focus: 'series'
                },
                itemStyle: {
                    borderRadius: [6, 6, 0, 0],
                    borderWidth: 1,
                    borderColor: '#fff'
                },
                label: {
                    show: true,
                    position: 'inside',
                    formatter: '{c}',
                    fontSize: 9,
                    color: '#fff',
                    fontWeight: 'bold'
                },
                data: [62, 82, 91, 84, 109, 110, 120],
                barMaxWidth: 40
            }
        ]
    };

    myChart.setOption(option);

    window.addEventListener('resize', function () {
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
            formatter: function (params) {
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
                color: '#2E5090',
                borderRadius: 6,
                borderWidth: 2,
                borderColor: '#fff'
            },
            lineStyle: {
                color: '#2E5090',
                width: 3
            },
            symbolSize: 10,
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

    window.addEventListener('resize', function () {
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
            formatter: function (params) {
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
                    { value: 1200, name: '计算机学院', itemStyle: { color: '#E74C3C' } },
                    { value: 900, name: '大数据学院', itemStyle: { color: '#2C3E50' } },
                    { value: 600, name: '财金学院', itemStyle: { color: '#52C9B0' } }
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
                    { value: 800, name: '软件技术', itemStyle: { color: '#F39C12' } },
                    { value: 400, name: '移动应用开发', itemStyle: { color: '#E67E22' } },
                    { value: 400, name: '大数据技术与应用', itemStyle: { color: '#D35400' } },
                    // 大数据学院专业  
                    { value: 300, name: '移动互联应用技术', itemStyle: { color: '#1ABC9C' } },
                    { value: 200, name: '云计算技术与应用', itemStyle: { color: '#16A085' } },
                    // 财金学院专业
                    { value: 400, name: '投资与理财', itemStyle: { color: '#95A5A6' } },
                    { value: 200, name: '财务管理', itemStyle: { color: '#7F8C8D' } }
                ]
            }
        ]
    };

    myChart.setOption(option);

    window.addEventListener('resize', function () {
        myChart.resize();
    });
})();

// 第五个图表配置 - 阶梯瀑布图（标准格式）
(function () {
    var myChart = echarts.init(document.getElementById('waterfall'));

    var option = {
        title: {
            text: '小浩上个月基本开销阶梯瀑布图',
            subtext: '单位：元',
            left: 'center'
        },
        tooltip: {
            trigger: 'axis',
            axisPointer: {
                type: 'shadow'
            },
            formatter: function (params) {
                var tar = params[1];
                return tar.name + '<br/>' + tar.seriesName + ' : ' + tar.value + '元';
            }
        },
        grid: {
            left: '3%',
            right: '4%',
            bottom: '3%',
            containLabel: true
        },
        xAxis: {
            type: 'category',
            splitLine: { show: false },
            data: ['总费用', '日用品费', '伙食费', '交通费', '水电费', '房租']
        },
        yAxis: {
            type: 'value'
        },
        series: [
            {
                name: 'Placeholder',
                type: 'bar',
                stack: 'Total',
                itemStyle: {
                    borderColor: 'transparent',
                    color: 'transparent',
                    borderRadius: [8, 8, 8, 8]
                },
                emphasis: {
                    itemStyle: {
                        borderColor: 'transparent',
                        color: 'transparent'
                    }
                },
                data: [0, 2500, 1400, 1200, 900, 0]
            },
            {
                name: '支出金额',
                type: 'bar',
                stack: 'Total',
                label: {
                    show: true,
                    position: 'inside',
                    formatter: '{c}元',
                    fontSize: 11,
                    color: '#fff',
                    fontWeight: 'bold'
                },
                itemStyle: {
                    color: '#5470C6',
                    borderRadius: [8, 8, 8, 8],
                    borderColor: '#fff',
                    borderWidth: 1
                },
                data: [2800, 300, 1100, 200, 300, 900],
                barMaxWidth: 50
            }
        ]
    };

    myChart.setOption(option);

    window.addEventListener('resize', function () {
        myChart.resize();
    });
})();

// 第六个图表配置 - 堆叠条形图（标准格式）
(function () {
    var myChart = echarts.init(document.getElementById('stackstrip'));

    var option = {
        title: {
            text: '不同产品在各商场的销量',
            subtext: '单位：件',
            left: 'center'
        },
        tooltip: {
            trigger: 'axis',
            axisPointer: {
                type: 'shadow'
            }
        },
        legend: {},
        xAxis: {
            type: 'value'
        },
        yAxis: {
            type: 'category',
            data: ['A商场', 'B商场', 'C商场', 'D商场', 'E商场', 'F商场']
        },
        series: [
            {
                name: '产品1',
                type: 'bar',
                stack: 'total',
                label: {
                    show: true,
                    position: 'inside',
                    formatter: '{c}',
                    fontSize: 9,
                    color: '#fff',
                    fontWeight: 'bold'
                },
                emphasis: {
                    focus: 'series'
                },
                itemStyle: {
                    color: '#FF6B6B',
                    borderRadius: [0, 0, 0, 0],
                    borderWidth: 1,
                    borderColor: '#fff'
                },
                data: [320, 320, 220, 150, 420, 180],
                barMaxWidth: 30
            },
            {
                name: '产品2',
                type: 'bar',
                stack: 'total',
                label: {
                    show: true,
                    position: 'inside',
                    formatter: '{c}',
                    fontSize: 9,
                    color: '#fff',
                    fontWeight: 'bold'
                },
                emphasis: {
                    focus: 'series'
                },
                itemStyle: {
                    color: '#4ECDC4',
                    borderRadius: [0, 0, 0, 0],
                    borderWidth: 1,
                    borderColor: '#fff'
                },
                data: [302, 332, 182, 212, 300, 310]
            },
            {
                name: '产品3',
                type: 'bar',
                stack: 'total',
                label: {
                    show: true,
                    position: 'inside',
                    formatter: '{c}',
                    fontSize: 9,
                    color: '#fff',
                    fontWeight: 'bold'
                },
                emphasis: {
                    focus: 'series'
                },
                itemStyle: {
                    color: '#45B7D1',
                    borderRadius: [0, 0, 0, 0],
                    borderWidth: 1,
                    borderColor: '#fff'
                },
                data: [301, 320, 191, 201, 400, 250]
            },
            {
                name: '产品4',
                type: 'bar',
                stack: 'total',
                label: {
                    show: true,
                    position: 'inside',
                    formatter: '{c}',
                    fontSize: 9,
                    color: '#fff',
                    fontWeight: 'bold'
                },
                emphasis: {
                    focus: 'series'
                },
                itemStyle: {
                    color: '#96CEB4',
                    borderRadius: [0, 0, 0, 0],
                    borderWidth: 1,
                    borderColor: '#fff'
                },
                data: [334, 334, 234, 154, 290, 490]
            },
            {
                name: '产品5',
                type: 'bar',
                stack: 'total',
                label: {
                    show: true,
                    position: 'inside',
                    formatter: '{c}',
                    fontSize: 9,
                    color: '#fff',
                    fontWeight: 'bold'
                },
                emphasis: {
                    focus: 'series'
                },
                itemStyle: {
                    color: '#FECA57',
                    borderRadius: [0, 0, 0, 0],
                    borderWidth: 1,
                    borderColor: '#fff'
                },
                data: [330, 330, 330, 330, 310, 243]
            },
            {
                name: '产品6',
                type: 'bar',
                stack: 'total',
                label: {
                    show: true,
                    position: 'inside',
                    formatter: '{c}',
                    fontSize: 9,
                    color: '#fff',
                    fontWeight: 'bold'
                },
                emphasis: {
                    focus: 'series'
                },
                itemStyle: {
                    color: '#FF9FF3',
                    borderRadius: [0, 8, 8, 0],
                    borderWidth: 1,
                    borderColor: '#fff'
                },
                data: [490, 480, 290, 190, 280, 298]
            }
        ]
    };

    myChart.setOption(option);

    window.addEventListener('resize', function () {
        myChart.resize();
    });
})();

// 第七个图表配置 - 身高体重散点图（含涟漪动画）
(function () {
    var myChart = echarts.init(document.getElementById('scatter'));

    // 身高体重数据
    var heightWeightData = [
        [152, 50.5], [160, 52.3], [165, 54], [168, 55], [168, 60],
        [169.5, 60.8], [170, 62], [172.6, 60], [172.5, 62], [173, 64.4],
        [173.5, 63.2], [174, 72.2], [174, 65.6], [175.5, 64], [176, 65],
        [178, 73.5], [180, 70], [184, 75.5], [182, 72], [188, 77]
    ];

    // 特殊点数据（最低点和最高点）
    var specialPoints = [
        [152, 50.5],  // 最低点
        [188, 77]     // 最高点
    ];

    var option = {
        title: {
            text: '身高与体重关系散点图',
            subtext: '身高(cm) vs 体重(kg)',
            left: 'center',
            textStyle: {
                fontSize: 16,
                fontWeight: 'bold',
                color: '#333'
            }
        },
        tooltip: {
            trigger: 'item',
            formatter: function (params) {
                return '身高: ' + params.value[0] + 'cm<br/>' +
                    '体重: ' + params.value[1] + 'kg';
            }
        },
        grid: {
            left: '10%',
            right: '10%',
            bottom: '10%',
            top: '20%'
        },
        xAxis: {
            type: 'value',
            name: '身高(cm)',
            nameLocation: 'center',
            nameGap: 25,
            scale: true,
            splitLine: {
                show: true,
                lineStyle: {
                    color: '#f0f0f0'
                }
            }
        },
        yAxis: {
            type: 'value',
            name: '体重(kg)',
            nameLocation: 'center',
            nameGap: 35,
            scale: true,
            splitLine: {
                show: true,
                lineStyle: {
                    color: '#f0f0f0'
                }
            }
        },
        series: [
            // 基础散点图
            {
                name: '身高体重',
                type: 'scatter',
                data: heightWeightData,
                symbolSize: 8,
                itemStyle: {
                    color: '#5470C6',
                    borderColor: '#fff',
                    borderWidth: 1
                }
            },
            // 涟漪动画散点图（特殊点）
            {
                name: '特殊点',
                type: 'effectScatter',
                data: specialPoints,
                symbolSize: 15,
                showEffectOn: 'render',
                rippleEffect: {
                    color: '#FF6B6B',
                    number: 3,
                    period: 4.2,
                    scale: 2.5,
                    brushType: 'stroke'
                },
                itemStyle: {
                    color: '#FF6B6B',
                    borderColor: '#fff',
                    borderWidth: 2
                },
                label: {
                    show: true,
                    position: 'top',
                    formatter: function (params) {
                        if (params.value[0] === 152) {
                            return '最低点';
                        } else if (params.value[0] === 188) {
                            return '最高点';
                        }
                    },
                    fontSize: 11,
                    color: '#FF6B6B',
                    fontWeight: 'bold'
                }
            }
        ]
    };

    myChart.setOption(option);

    window.addEventListener('resize', function () {
        myChart.resize();
    });
})();

// 第八个图表配置 - 新产品成交量气泡图
(function () {
    var myChart = echarts.init(document.getElementById('bubble'));

    // 定义时间和星期数据
    var hours = [];
    for (var i = 0; i < 24; i++) {
        hours.push(i + '时');
    }

    var days = ['周一', '周二', '周三', '周四', '周五', '周六', '周日'];

    // 成交量数据 - 按照 [时间索引, 星期索引, 成交量] 格式
    var salesData = [
        // 0时数据
        [0, 0, 2], [0, 1, 1], [0, 2, 7], [0, 3, 1], [0, 4, 7], [0, 5, 5], [0, 6, 1],
        // 1时数据
        [1, 0, 1], [1, 1, 3], [1, 2, 3], [1, 3, 1], [1, 4, 0], [1, 5, 1], [1, 6, 0],
        // 3时数据
        [3, 0, 2],
        // 5时数据
        [5, 1, 1],
        // 8时数据
        [8, 0, 2], [8, 2, 1],
        // 9时数据
        [9, 1, 2],
        // 10时数据
        [10, 0, 4], [10, 1, 4], [10, 2, 5], [10, 3, 3], [10, 4, 5], [10, 5, 0], [10, 6, 1],
        // 11时数据
        [11, 0, 1], [11, 1, 4], [11, 2, 4], [11, 3, 2], [11, 4, 2], [11, 5, 2], [11, 6, 0],
        // 12时数据
        [12, 0, 5], [12, 1, 2], [12, 2, 7], [12, 3, 1], [12, 4, 2], [12, 5, 4], [12, 6, 2],
        // 13时数据
        [13, 0, 10], [13, 1, 4], [13, 2, 14], [13, 3, 9], [13, 4, 6], [13, 5, 1], [13, 6, 1],
        // 14时数据
        [14, 0, 5], [14, 1, 4], [14, 2, 13], [14, 3, 8], [14, 4, 9], [14, 5, 1], [14, 6, 3],
        // 15时数据
        [15, 0, 7], [15, 1, 14], [15, 2, 12], [15, 3, 10], [15, 4, 11], [15, 5, 3], [15, 6, 4],
        // 16时数据
        [16, 0, 11], [16, 1, 12], [16, 2, 9], [16, 3, 6], [16, 4, 6], [16, 5, 4], [16, 6, 0],
        // 17时数据
        [17, 0, 6], [17, 1, 1], [17, 2, 5], [17, 3, 5], [17, 4, 7], [17, 5, 6], [17, 6, 0],
        // 18时数据
        [18, 0, 0], [18, 1, 8], [18, 2, 5], [18, 3, 5], [18, 4, 8], [18, 5, 4], [18, 6, 0],
        // 19时数据
        [19, 0, 5], [19, 1, 5], [19, 2, 10], [19, 3, 5], [19, 4, 12], [19, 5, 4], [19, 6, 0],
        // 20时数据
        [20, 0, 3], [20, 1, 3], [20, 2, 6], [20, 3, 7], [20, 4, 5], [20, 5, 3], [20, 6, 1],
        // 21时数据
        [21, 0, 4], [21, 1, 7], [21, 2, 4], [21, 3, 4], [21, 4, 5], [21, 5, 3], [21, 6, 2],
        // 22时数据
        [22, 0, 2], [22, 1, 3], [22, 2, 4], [22, 3, 2], [22, 4, 7], [22, 5, 2], [22, 6, 2],
        // 23时数据
        [23, 0, 0], [23, 1, 0], [23, 2, 1], [23, 3, 4], [23, 4, 2], [23, 5, 5], [23, 6, 6]
    ];

    var option = {
        title: {
            text: '新产品一周成交量分布',
            subtext: '气泡大小表示成交量',
            left: 'center',
            textStyle: {
                fontSize: 16,
                fontWeight: 'bold',
                color: '#333'
            }
        },
        tooltip: {
            trigger: 'item',
            formatter: function (params) {
                var hourName = hours[params.value[0]];
                var dayName = days[params.value[1]];
                var sales = params.value[2];
                return dayName + ' ' + hourName + '<br/>' +
                    '成交量: ' + sales + '件';
            }
        },
        grid: {
            left: '10%',
            right: '5%',
            top: '20%',
            bottom: '10%'
        },
        xAxis: {
            type: 'category',
            data: hours,
            name: '时间',
            nameLocation: 'center',
            nameGap: 25,
            axisLabel: {
                interval: 1,
                rotate: 45,
                fontSize: 10
            },
            splitLine: {
                show: true,
                lineStyle: {
                    color: '#f0f0f0'
                }
            }
        },
        yAxis: {
            type: 'category',
            data: days,
            name: '星期',
            nameLocation: 'center',
            nameGap: 35,
            axisLine: {
                show: false
            },
            splitLine: {
                show: true,
                lineStyle: {
                    color: '#f0f0f0'
                }
            }
        },
        series: [
            {
                name: '成交量',
                type: 'scatter',
                data: salesData,
                symbolSize: function (val) {
                    if (val[2] === 0) return 0; // 不显示0成交量
                    return val[2] * 3; // 放大气泡以便观察
                },
                itemStyle: {
                    color: function (params) {
                        var sales = params.value[2];
                        if (sales >= 12) return '#FF6B6B';      // 高成交量 - 红色
                        else if (sales >= 8) return '#4ECDC4';  // 中等成交量 - 青色
                        else if (sales >= 4) return '#45B7D1';  // 较低成交量 - 蓝色
                        else return '#96CEB4';                   // 低成交量 - 绿色
                    },
                    borderColor: '#fff',
                    borderWidth: 1
                },
                label: {
                    show: true,
                    formatter: function (params) {
                        return params.value[2] > 0 ? params.value[2] : '';
                    },
                    fontSize: 9,
                    color: '#333',
                    fontWeight: 'bold'
                }
            }
        ]
    };

    myChart.setOption(option);

    window.addEventListener('resize', function () {
        myChart.resize();
    });
})();
// 第十个图表配置 - 销售经理任务完成率仪表盘（原有内容）
(function () {
    var gaugeContainer = document.getElementById('gauge');
    if (!gaugeContainer) {
        return;
    }

    var myChart = echarts.init(gaugeContainer);

    var managerData = [
        { name: '刘寅', sales: 21644600.6, target: 23501076.329 },
        { name: '王斌', sales: 20196944.84, target: 22316980.37 },
        { name: '袁波', sales: 16915156.38, target: 17152634.21 }
    ];

    var colors = ['#5470C6', '#91CC75', '#EE6666'];
    var detailOffsets = [
        { title: ['-55%', '78%'], detail: ['-55%', '62%'] },
        { title: ['0%', '92%'], detail: ['0%', '76%'] },
        { title: ['55%', '78%'], detail: ['55%', '62%'] }
    ];

    function getCompletion(sales, target) {
        if (!target) {
            return 0;
        }
        return +(sales / target * 100).toFixed(2);
    }

    var gaugeData = managerData.map(function (item, index) {
        var percent = getCompletion(item.sales, item.target);
        return {
            value: percent,
            name: item.name,
            title: {
                offsetCenter: detailOffsets[index].title,
                color: colors[index],
                fontSize: 12
            },
            detail: {
                valueAnimation: true,
                formatter: percent.toFixed ? percent.toFixed(2) + '%' : '{value}%',
                offsetCenter: detailOffsets[index].detail,
                color: colors[index],
                fontWeight: 'bold',
                fontSize: 16
            },
            itemStyle: {
                color: colors[index]
            }
        };
    });

    var option = {
        title: {
            text: '销售经理任务完成率',
            left: 'center',
            top: '4%',
            textStyle: {
                fontSize: 16,
                fontWeight: 'bold'
            }
        },
        tooltip: {
            formatter: function (params) {
                var record = managerData[params.dataIndex];
                return params.name + '<br/>完成率：' + params.value + '%<br/>销售额：' +
                    record.sales.toLocaleString('zh-CN') + ' 元<br/>任务额：' +
                    record.target.toLocaleString('zh-CN') + ' 元';
            }
        },
        series: [
            {
                name: '任务完成率',
                type: 'gauge',
                center: ['50%', '58%'],
                startAngle: 210,
                endAngle: -30,
                min: 0,
                max: 120,
                splitNumber: 6,
                radius: '75%',
                axisLine: {
                    lineStyle: {
                        width: 14,
                        color: [
                            [0.5, '#FF6B6B'],
                            [0.833, '#FFD166'],
                            [1, '#06D6A0']
                        ]
                    }
                },
                pointer: {
                    icon: 'path://M12.8 0L12.8 124.72L9.6 129.92L6.4 124.72L6.4 0Z',
                    length: '55%',
                    width: 10,
                    offsetCenter: [0, '8%']
                },
                axisTick: {
                    distance: -20,
                    length: 8,
                    splitNumber: 5,
                    lineStyle: {
                        color: '#999',
                        width: 1
                    }
                },
                splitLine: {
                    distance: -24,
                    length: 12,
                    lineStyle: {
                        color: '#999',
                        width: 2
                    }
                },
                axisLabel: {
                    color: '#666',
                    fontSize: 10,
                    distance: -40,
                    formatter: '{value}%'
                },
                detail: {
                    valueAnimation: true,
                    formatter: '{value}%'
                },
                data: gaugeData
            }
        ]
    };

    myChart.setOption(option);

    window.addEventListener('resize', function () {
        myChart.resize();
    });
})();
// 作业加练 - PPT 风格销售经理仪表盘（分开展示三位经理）
(function () {
    var managerConfig = [
        { id: 'manager-gauge', name: '王斌', sales: 20196944.84, target: 22316980.37 },
        { id: 'manager-gauge-2', name: '刘寅', sales: 21644600.6, target: 23501076.329 },
        { id: 'manager-gauge-3', name: '袁波', sales: 16915156.38, target: 17152634.21 }
    ];

    var segmentColors = [
        [1 / 6, '#9ee6ff'],
        [2 / 6, '#63d6ff'],
        [3 / 6, '#2899ff'],
        [4 / 6, '#1a63ff'],
        [5 / 6, '#ffe766'],
        [1, '#ff9f7f']
    ];

    managerConfig.forEach(function (item, index) {
        var dom = document.getElementById(item.id);
        if (!dom) {
            return;
        }

        var completion = item.target ? +(item.sales / item.target * 100).toFixed(2) : 0;
        var chart = echarts.init(dom);

        var graphicElements = [
            {
                type: 'text',
                left: 'center',
                top: '92%',
                style: {
                    text: item.name,
                    fontSize: 16,
                    fontWeight: 'bold',
                    fill: '#3e4a66'
                }
            }
        ];

        if (index === 0) {
            graphicElements.push({
                type: 'text',
                left: 'center',
                top: '2%',
                style: {
                    text: '作业：销售经理任务完成率（PPT 仪表盘）',
                    fontSize: 18,
                    fontWeight: 'bold',
                    fill: '#2f3c56'
                }
            });
        }

        var option = {
            title: {
                show: false
            },
            tooltip: {
                formatter: function () {
                    return item.name + '<br/>完成率：' + completion.toFixed(2) + '%<br/>销售额：' +
                        item.sales.toLocaleString('zh-CN') + ' 元<br/>任务额：' +
                        item.target.toLocaleString('zh-CN') + ' 元';
                }
            },
            graphic: graphicElements,
            series: [
                {
                    name: '实际进度',
                    type: 'gauge',
                    center: ['50%', '60%'],
                    startAngle: 210,
                    endAngle: -30,
                    min: 0,
                    max: 120,
                    splitNumber: 6,
                    radius: '78%',
                    axisLine: {
                        lineStyle: {
                            width: 22,
                            color: segmentColors
                        }
                    },
                    pointer: {
                        icon: 'path://M6.2 0L12 128L6 134L0 128L5.8 0Z',
                        length: '55%',
                        width: 8,
                        offsetCenter: [0, '6%'],
                        itemStyle: {
                            color: '#435bd4',
                            shadowBlur: 6,
                            shadowColor: 'rgba(67, 91, 212, 0.45)'
                        }
                    },
                    axisTick: {
                        distance: -24,
                        splitNumber: 4,
                        lineStyle: {
                            color: '#96a2bb'
                        }
                    },
                    splitLine: {
                        distance: -28,
                        length: 16,
                        lineStyle: {
                            width: 2,
                            color: '#7c89a4'
                        }
                    },
                    axisLabel: {
                        distance: -38,
                        color: '#5c6788',
                        fontSize: 12,
                        fontWeight: 'bold',
                        formatter: '{value}'
                    },
                    title: {
                        show: true,
                        offsetCenter: [0, '70%'],
                        color: '#627289',
                        fontSize: 14,
                        fontWeight: 'bold'
                    },
                    detail: {
                        valueAnimation: true,
                        formatter: function (value) {
                            return value.toFixed(2) + '%';
                        },
                        color: '#1f2d4d',
                        fontSize: 38,
                        fontWeight: 'bold',
                        offsetCenter: [0, '5%']
                    },
                    data: [{ value: completion, name: '完成率' }]
                }
            ]
        };

        chart.setOption(option);

        window.addEventListener('resize', function () {
            chart.resize();
        });
    });
})();

// 作业：菜系销量旭日图
(function () {
    var container = document.getElementById('sunburst');
    if (!container) {
        return;
    }

    var myChart = echarts.init(container);

    var cuisineData = [
        {
            name: '川菜',
            itemStyle: { color: '#FF6B6B' },
            children: [
                { name: '辣子鸡', value: 20 },
                { name: '川味火锅', value: 15 },
                { name: '水煮肉', value: 13 },
                { name: '鱼香肉丝', value: 21 }
            ]
        },
        {
            name: '鲁菜',
            itemStyle: { color: '#FFD166' },
            children: [
                { name: '糖醋鲤鱼', value: 20 },
                { name: '白切鸡', value: 16 }
            ]
        },
        {
            name: '粤菜',
            itemStyle: { color: '#4ECDC4' },
            children: [
                { name: '潮汕牛肉火锅', value: 8 },
                { name: '剁椒鱼头', value: 9 }
            ]
        },
        {
            name: '湘菜',
            itemStyle: { color: '#1A7F64' },
            children: [
                { name: '长沙麻仁香酥鸭', value: 30 }
            ]
        },
        {
            name: '苏菜',
            itemStyle: { color: '#4D9DE0' },
            children: [
                { name: '松鼠鳜鱼', value: 23 }
            ]
        },
        {
            name: '闽菜',
            itemStyle: { color: '#6C5B7B' },
            children: [
                { name: '佛跳墙', value: 14 },
                { name: '福建酿豆腐', value: 11 },
                { name: '干菜焖肉', value: 21 }
            ]
        },
        {
            name: '浙菜',
            itemStyle: { color: '#3E92CC' },
            children: [
                { name: '荷叶粉蒸肉', value: 15 },
                { name: '西湖醋鱼', value: 17 },
                { name: '龙井虾仁', value: 25 }
            ]
        },
        {
            name: '徽菜',
            itemStyle: { color: '#F08A5D' },
            children: [
                { name: '臭鳜鱼', value: 19 },
                { name: '徽州毛豆腐', value: 10 }
            ]
        }
    ];

    var option = {
        title: {
            text: '各菜系热门菜品销量旭日图',
            left: 'center',
            top: '4%'
        },
        tooltip: {
            trigger: 'item',
            formatter: function (params) {
                var path = params.treePathInfo || [];
                var cuisine = path.length > 1 ? path[1].name : params.name;
                var dish = params.data && params.data.children ? '总计' : params.name;
                var value = params.value || 0;
                return '菜系：' + cuisine + '<br/>菜品：' + dish + '<br/>销量：' + value + ' 份';
            }
        },
        series: [
            {
                type: 'sunburst',
                data: cuisineData,
                radius: ['12%', '80%'],
                sort: undefined,
                emphasis: {
                    focus: 'ancestor'
                },
                levels: [
                    {},
                    {
                        r0: '12%',
                        r: '38%',
                        label: {
                            rotate: 0,
                            fontSize: 12,
                            fontWeight: 'bold'
                        },
                        itemStyle: {
                            borderColor: '#fff',
                            borderWidth: 2
                        }
                    },
                    {
                        r0: '38%',
                        r: '80%',
                        label: {
                            rotate: 'radial',
                            fontSize: 11
                        },
                        itemStyle: {
                            borderColor: '#f6f6f6',
                            borderWidth: 1
                        }
                    }
                ]
            }
        ]
    };

    myChart.setOption(option);

    window.addEventListener('resize', function () {
        myChart.resize();
    });
})();

// 作业：图书借阅流动桑基图
(function () {
    var container = document.getElementById('sankey');
    if (!container) {
        return;
    }

    var myChart = echarts.init(container);

    var option = {
        title: {
            text: '图书借阅流动情况',
            left: 'center',
            top: '5%'
        },
        tooltip: {
            trigger: 'item',
            triggerOn: 'mousemove'
        },
        series: [
            {
                type: 'sankey',
                top: '15%',
                bottom: '10%',
                data: [
                    { name: '学生' },
                    { name: '教师' },
                    { name: '文学类' },
                    { name: '科技类' },
                    { name: '教材类' }
                ],
                links: [
                    { source: '学生', target: '文学类', value: 1200 },
                    { source: '学生', target: '科技类', value: 800 },
                    { source: '学生', target: '教材类', value: 1500 },
                    { source: '教师', target: '文学类', value: 300 },
                    { source: '教师', target: '科技类', value: 1000 },
                    { source: '教师', target: '教材类', value: 200 }
                ],
                emphasis: {
                    focus: 'adjacency'
                },
                lineStyle: {
                    color: 'source',
                    curveness: 0.5
                },
                label: {
                    position: 'right'
                }
            }
        ]
    };

    myChart.setOption(option);

    window.addEventListener('resize', function () {
        myChart.resize();
    });
})();
