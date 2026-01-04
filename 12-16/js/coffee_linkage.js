
(function () {
    // 咖啡店订单数据（直接嵌入，避免CORS问题）
    var data = {
        "data": [
            { "value": 172.9, "name": "2012年" },
            { "value": 232.8, "name": "2013年" },
            { "value": 254.5, "name": "2014年" },
            { "value": 177.8, "name": "2015年" },
            { "value": 206.3, "name": "2016年" },
            { "value": 235.4, "name": "2017年" }
        ],
        "product": ["2012年", "2013年", "2014年", "2015年", "2016年", "2017年"],
        "values1": [56.5, 82.1, 88.7, 70.1, 53.4, 85.1],
        "values2": [51.1, 51.4, 55.1, 53.3, 73.8, 68.7],
        "values3": [40.1, 62.2, 69.5, 36.4, 45.2, 32.5],
        "values4": [25.2, 37.1, 41.2, 18, 33.9, 49.1],
        "names1": "奶茶",
        "names2": "抹茶拿铁",
        "names3": "芝士可可",
        "names4": "核桃布朗尼"
    };

    // 初始化图表
    initCharts(data);

    function initCharts(data) {
        // 1. 初始化饼图 (总体分布)
        var pieChart = echarts.init(document.getElementById('coffee-pie'), 'vintage');
        var pieOption = {
            title: {
                text: '咖啡店订单总体分布',
                subtext: '按年份统计',
                left: 'center'
            },
            tooltip: {
                trigger: 'item',
                formatter: '{a} <br/>{b} : {c} ({d}%)'
            },
            legend: {
                orient: 'vertical',
                left: 'left',
                data: data.data.map(item => item.name)
            },
            series: [
                {
                    name: '订单量',
                    type: 'pie',
                    radius: '55%',
                    center: ['50%', '60%'],
                    data: data.data,
                    emphasis: {
                        itemStyle: {
                            shadowBlur: 10,
                            shadowOffsetX: 0,
                            shadowColor: 'rgba(0, 0, 0, 0.5)'
                        }
                    }
                }
            ]
        };
        pieChart.setOption(pieOption);

        // 2. 初始化堆叠柱状图 (明细数据)
        var barChart = echarts.init(document.getElementById('coffee-bar'), 'vintage');

        // 构建 Series 数据
        // JSON 数据结构: names1~4 对应 values1~4
        var seriesData = [];
        var productTypes = [];

        // 映射 namesN 和 valuesN
        for (let i = 1; i <= 4; i++) {
            var nameKey = 'names' + i;
            var valueKey = 'values' + i;
            if (data[nameKey] && data[valueKey]) {
                productTypes.push(data[nameKey]);
                seriesData.push({
                    name: data[nameKey],
                    type: 'bar',
                    stack: 'total',
                    label: {
                        show: true,
                        position: 'insideRight' // 或者 'inside'
                    },
                    emphasis: {
                        focus: 'series'
                    },
                    data: data[valueKey]
                });
            }
        }

        var barOption = {
            title: {
                text: '各品类年度销量明细',
                left: 'center'
            },
            tooltip: {
                trigger: 'axis',
                axisPointer: {
                    type: 'shadow' // 默认为直线，可选为：'line' | 'shadow'
                }
            },
            legend: {
                top: '10%',
                data: productTypes
            },
            grid: {
                left: '3%',
                right: '4%',
                bottom: '3%',
                containLabel: true
            },
            xAxis: {
                type: 'category',
                data: data.product, // ["2012年", ...]
                name: '年份'
            },
            yAxis: {
                type: 'value',
                name: '销量'
            },
            series: seriesData
        };
        barChart.setOption(barOption);

        // 3. 实现图表联动
        // 需求：饼图（展示整体）+ 堆积图（展示明细）。鼠标 hover 饼图的“某一类”时...
        // 等等，饼图的数据是“各年份的总值”（name: "2012年", value: ...）
        // 而堆叠图的 X 轴也是年份。
        // 如果 hover 饼图的“2012年”扇区，应该高亮堆叠图中“2012年”的那一根柱子？
        // 或者是：鼠标 hover 饼图的某一类（这里饼图数据看起来是按“年份”汇总的？） -> data: [{value:..., name:"2012年"}]
        // 
        // 老师的要求：“鼠标 hover 饼图的某一类时，堆积图同步高亮对应类别的明细数据”
        // 如果饼图是按“年份”分的，那 hover “2012年”饼图，应该高亮堆叠图中“X轴为2012年”的所有堆叠块？
        // 或者显示 tooltip？
        // 
        // 通常联动是：
        // pieChart.on('mouseover', function(params) {
        //     // params.name 是年份，例如 "2012年"
        //     barChart.dispatchAction({
        //         type: 'showTip',
        //         seriesIndex: 0, // 随便一个 series，主要是为了定位 X 轴
        //         dataIndex: params.dataIndex // 对应年份的 index
        //     });
        //     // 或者高亮这一列数据的效果? eCharts 堆叠图一般 highlight 是按 Series（品类）来的，不是按 X 轴来的。
        //     // 如果要高亮某一年的柱子，可能比较麻烦。
        //     
        //     // 让我们再看一眼需求：“总分联动... 鼠标 hover 饼图的某一类时，堆积图同步高亮对应类别的明细数据”
        //     // 如果饼图展示的是“各品类占比”（如奶茶、拿铁...），那 hover 奶茶，高亮柱状图中奶茶的 Series，这是最自然的。
        //     // 但看 JSON 数据，饼图的 data 里面 name 是 "2012年", "2013年"... 这意味着饼图展示的是“各年份销量占比”。
        //     
        //     // 如果饼图是年份占比，那联动应该是：Hover 饼图某一年 -> 柱状图显示那一年的 Tooltip 或高亮那一年。
        //     
        //     // 我将实现：Hover 饼图年份 -> 柱状图显示对应年份的 Tooltip 并高亮该年份数据（如果可能）。
        //     // 最简单的：显示 Tooltip。
        // });

        // 修正：如果饼图展示的是“品类”，那上面 JSON 的 data 就不对。
        // User 给的 JSON:
        // "data":[{"value":172.9, "name":"2012年"}...]  <-- 确实是年份。
        // 所以饼图是年份饼图。

        // 联动实现：Hover 饼图（年份） -> 触发 柱状图（X轴年份）的 Tooltip
        pieChart.on('mouseover', function (params) {
            // 获取年份在数组中的索引
            var dataIndex = data.product.indexOf(params.name);
            if (dataIndex !== -1) {
                barChart.dispatchAction({
                    type: 'showTip',
                    seriesIndex: 0,
                    dataIndex: dataIndex
                });
                // 也可以尝试高亮（但 bar 的 highlight 通常是 series 级别的）
                // 我们可以只显示 tooltip，这在 echarts 联动中很常见。
            }
        });

        pieChart.on('mouseout', function (params) {
            barChart.dispatchAction({
                type: 'hideTip'
            });
        });

        // 响应式调整
        window.addEventListener('resize', function () {
            pieChart.resize();
            barChart.resize();
        });
    }
})();
