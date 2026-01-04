// 气泡图参数对比实验1：小气泡无标签单色
(function () {
    var myChart = echarts.init(document.getElementById('bubble1'));
    
    var hours = [];
    for (var i = 0; i < 24; i++) {
        hours.push(i + '时');
    }
    
    var days = ['周一', '周二', '周三', '周四', '周五', '周六', '周日'];
    
    var salesData = [
        [0, 0, 2], [0, 1, 1], [0, 2, 7], [0, 3, 1], [0, 4, 7], [0, 5, 5], [0, 6, 1],
        [1, 0, 1], [1, 1, 3], [1, 2, 3], [1, 3, 1], [1, 4, 0], [1, 5, 1], [1, 6, 0],
        [3, 0, 2], [5, 1, 1], [8, 0, 2], [8, 2, 1], [9, 1, 2],
        [10, 0, 4], [10, 1, 4], [10, 2, 5], [10, 3, 3], [10, 4, 5], [10, 5, 0], [10, 6, 1],
        [11, 0, 1], [11, 1, 4], [11, 2, 4], [11, 3, 2], [11, 4, 2], [11, 5, 2], [11, 6, 0],
        [12, 0, 5], [12, 1, 2], [12, 2, 7], [12, 3, 1], [12, 4, 2], [12, 5, 4], [12, 6, 2],
        [13, 0, 10], [13, 1, 4], [13, 2, 14], [13, 3, 9], [13, 4, 6], [13, 5, 1], [13, 6, 1],
        [14, 0, 5], [14, 1, 4], [14, 2, 13], [14, 3, 8], [14, 4, 9], [14, 5, 1], [14, 6, 3],
        [15, 0, 7], [15, 1, 14], [15, 2, 12], [15, 3, 10], [15, 4, 11], [15, 5, 3], [15, 6, 4],
        [16, 0, 11], [16, 1, 12], [16, 2, 9], [16, 3, 6], [16, 4, 6], [16, 5, 4], [16, 6, 0],
        [17, 0, 6], [17, 1, 1], [17, 2, 5], [17, 3, 5], [17, 4, 7], [17, 5, 6], [17, 6, 0],
        [18, 0, 0], [18, 1, 8], [18, 2, 5], [18, 3, 5], [18, 4, 8], [18, 5, 4], [18, 6, 0],
        [19, 0, 5], [19, 1, 5], [19, 2, 10], [19, 3, 5], [19, 4, 12], [19, 5, 4], [19, 6, 0],
        [20, 0, 3], [20, 1, 3], [20, 2, 6], [20, 3, 7], [20, 4, 5], [20, 5, 3], [20, 6, 1],
        [21, 0, 4], [21, 1, 7], [21, 2, 4], [21, 3, 4], [21, 4, 5], [21, 5, 3], [21, 6, 2],
        [22, 0, 2], [22, 1, 3], [22, 2, 4], [22, 3, 2], [22, 4, 7], [22, 5, 2], [22, 6, 2],
        [23, 0, 0], [23, 1, 0], [23, 2, 1], [23, 3, 4], [23, 4, 2], [23, 5, 5], [23, 6, 6]
    ];
    
    var option = {
        title: {
            text: '方案1：小气泡无标签单色',
            left: 'center',
            textStyle: { fontSize: 14, color: '#333' }
        },
        tooltip: {
            trigger: 'item',
            formatter: function(params) {
                var hourName = hours[params.value[0]];
                var dayName = days[params.value[1]];
                var sales = params.value[2];
                return dayName + ' ' + hourName + '<br/>成交量: ' + sales + '件';
            }
        },
        grid: { left: '10%', right: '5%', top: '20%', bottom: '10%' },
        xAxis: {
            type: 'category',
            data: hours,
            axisLabel: { interval: 2, fontSize: 9 }
        },
        yAxis: {
            type: 'category',
            data: days,
            axisLine: { show: false }
        },
        series: [{
            name: '成交量',
            type: 'scatter',
            data: salesData,
            symbolSize: function(val) {
                return val[2] === 0 ? 0 : val[2] * 2; // 小气泡
            },
            itemStyle: {
                color: '#5470C6', // 单一颜色
                borderColor: '#fff',
                borderWidth: 1
            },
            label: { show: false } // 无标签
        }]
    };
    
    myChart.setOption(option);
    window.addEventListener('resize', function() { myChart.resize(); });
})();

// 气泡图参数对比实验2：中等气泡有标签颜色分级
(function () {
    var myChart = echarts.init(document.getElementById('bubble2'));
    
    var hours = [];
    for (var i = 0; i < 24; i++) {
        hours.push(i + '时');
    }
    
    var days = ['周一', '周二', '周三', '周四', '周五', '周六', '周日'];
    
    var salesData = [
        [0, 0, 2], [0, 1, 1], [0, 2, 7], [0, 3, 1], [0, 4, 7], [0, 5, 5], [0, 6, 1],
        [1, 0, 1], [1, 1, 3], [1, 2, 3], [1, 3, 1], [1, 4, 0], [1, 5, 1], [1, 6, 0],
        [3, 0, 2], [5, 1, 1], [8, 0, 2], [8, 2, 1], [9, 1, 2],
        [10, 0, 4], [10, 1, 4], [10, 2, 5], [10, 3, 3], [10, 4, 5], [10, 5, 0], [10, 6, 1],
        [11, 0, 1], [11, 1, 4], [11, 2, 4], [11, 3, 2], [11, 4, 2], [11, 5, 2], [11, 6, 0],
        [12, 0, 5], [12, 1, 2], [12, 2, 7], [12, 3, 1], [12, 4, 2], [12, 5, 4], [12, 6, 2],
        [13, 0, 10], [13, 1, 4], [13, 2, 14], [13, 3, 9], [13, 4, 6], [13, 5, 1], [13, 6, 1],
        [14, 0, 5], [14, 1, 4], [14, 2, 13], [14, 3, 8], [14, 4, 9], [14, 5, 1], [14, 6, 3],
        [15, 0, 7], [15, 1, 14], [15, 2, 12], [15, 3, 10], [15, 4, 11], [15, 5, 3], [15, 6, 4],
        [16, 0, 11], [16, 1, 12], [16, 2, 9], [16, 3, 6], [16, 4, 6], [16, 5, 4], [16, 6, 0],
        [17, 0, 6], [17, 1, 1], [17, 2, 5], [17, 3, 5], [17, 4, 7], [17, 5, 6], [17, 6, 0],
        [18, 0, 0], [18, 1, 8], [18, 2, 5], [18, 3, 5], [18, 4, 8], [18, 5, 4], [18, 6, 0],
        [19, 0, 5], [19, 1, 5], [19, 2, 10], [19, 3, 5], [19, 4, 12], [19, 5, 4], [19, 6, 0],
        [20, 0, 3], [20, 1, 3], [20, 2, 6], [20, 3, 7], [20, 4, 5], [20, 5, 3], [20, 6, 1],
        [21, 0, 4], [21, 1, 7], [21, 2, 4], [21, 3, 4], [21, 4, 5], [21, 5, 3], [21, 6, 2],
        [22, 0, 2], [22, 1, 3], [22, 2, 4], [22, 3, 2], [22, 4, 7], [22, 5, 2], [22, 6, 2],
        [23, 0, 0], [23, 1, 0], [23, 2, 1], [23, 3, 4], [23, 4, 2], [23, 5, 5], [23, 6, 6]
    ];
    
    var option = {
        title: {
            text: '方案2：中等气泡有标签颜色分级',
            left: 'center',
            textStyle: { fontSize: 14, color: '#333' }
        },
        tooltip: {
            trigger: 'item',
            formatter: function(params) {
                var hourName = hours[params.value[0]];
                var dayName = days[params.value[1]];
                var sales = params.value[2];
                return dayName + ' ' + hourName + '<br/>成交量: ' + sales + '件';
            }
        },
        grid: { left: '10%', right: '5%', top: '20%', bottom: '10%' },
        xAxis: {
            type: 'category',
            data: hours,
            axisLabel: { interval: 2, fontSize: 9 }
        },
        yAxis: {
            type: 'category',
            data: days,
            axisLine: { show: false }
        },
        series: [{
            name: '成交量',
            type: 'scatter',
            data: salesData,
            symbolSize: function(val) {
                return val[2] === 0 ? 0 : val[2] * 3.5; // 中等气泡
            },
            itemStyle: {
                color: function(params) {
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
                show: true, // 有标签
                formatter: function(params) {
                    return params.value[2] > 0 ? params.value[2] : '';
                },
                fontSize: 9,
                color: '#333',
                fontWeight: 'bold'
            }
        }]
    };
    
    myChart.setOption(option);
    window.addEventListener('resize', function() { myChart.resize(); });
})();

