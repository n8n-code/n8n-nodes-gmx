import type { INodeProperties } from 'n8n-workflow';

export const marketsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Markets"
					]
				}
			},
			"options": [
				{
					"name": "Get Markets",
					"value": "Get Markets",
					"action": "Get Markets",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/markets"
						}
					}
				},
				{
					"name": "Get Markets Tickers",
					"value": "Get Markets Tickers",
					"action": "Get Markets Tickers",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/markets/tickers"
						}
					}
				},
				{
					"name": "Get Trading Capacity",
					"value": "Get Trading Capacity",
					"action": "Get Trading Capacity",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/markets/trading-capacity"
						}
					}
				},
				{
					"name": "Get Markets Info",
					"value": "Get Markets Info",
					"action": "Get Markets Info",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/markets/info"
						}
					}
				},
				{
					"name": "Get Markets Config",
					"value": "Get Markets Config",
					"action": "Get Markets Config",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/markets/config"
						}
					}
				},
				{
					"name": "Get Markets Values",
					"value": "Get Markets Values",
					"action": "Get Markets Values",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/markets/values"
						}
					}
				},
				{
					"name": "Get Market Book",
					"value": "Get Market Book",
					"action": "Get Market Book",
					"description": "The order book the `book:<market>` WebSocket channel streams: levels from the market's price impact curve, from the\nminimum position size up to its available liquidity. Fees are not in the levels.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/markets/book"
						}
					}
				},
				{
					"name": "Get Market Candles",
					"value": "Get Market Candles",
					"action": "Get Market Candles",
					"description": "Hourly or daily candles of a market with the volume GMX counts. OHLC are the oracle candles of the index token (the\npools of one coin share them); `volume` is the USD position size the bar's fills changed and `trades` their count,\nfrom the indexer. Bars ascend by open time; the newest one may still be forming.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/markets/candles"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /markets",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Markets"
					],
					"operation": [
						"Get Markets"
					]
				}
			}
		},
		{
			"displayName": "GET /markets/tickers",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Markets"
					],
					"operation": [
						"Get Markets Tickers"
					]
				}
			}
		},
		{
			"displayName": "Addresses",
			"name": "addresses",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "addresses",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Markets"
					],
					"operation": [
						"Get Markets Tickers"
					]
				}
			}
		},
		{
			"displayName": "Symbols",
			"name": "symbols",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "symbols",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Markets"
					],
					"operation": [
						"Get Markets Tickers"
					]
				}
			}
		},
		{
			"displayName": "GET /markets/trading-capacity",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Markets"
					],
					"operation": [
						"Get Trading Capacity"
					]
				}
			}
		},
		{
			"displayName": "Symbol",
			"name": "symbol",
			"required": true,
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "symbol",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Markets"
					],
					"operation": [
						"Get Trading Capacity"
					]
				}
			}
		},
		{
			"displayName": "Direction",
			"name": "direction",
			"required": true,
			"default": "long",
			"type": "options",
			"options": [
				{
					"name": "Long",
					"value": "long"
				},
				{
					"name": "Short",
					"value": "short"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "direction",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Markets"
					],
					"operation": [
						"Get Trading Capacity"
					]
				}
			}
		},
		{
			"displayName": "GET /markets/info",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Markets"
					],
					"operation": [
						"Get Markets Info"
					]
				}
			}
		},
		{
			"displayName": "GET /markets/config",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Markets"
					],
					"operation": [
						"Get Markets Config"
					]
				}
			}
		},
		{
			"displayName": "GET /markets/values",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Markets"
					],
					"operation": [
						"Get Markets Values"
					]
				}
			}
		},
		{
			"displayName": "GET /markets/book",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Markets"
					],
					"operation": [
						"Get Market Book"
					]
				}
			}
		},
		{
			"displayName": "Market",
			"name": "market",
			"required": true,
			"description": "Market token address",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "market",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Markets"
					],
					"operation": [
						"Get Market Book"
					]
				}
			}
		},
		{
			"displayName": "Depth",
			"name": "depth",
			"description": "Levels per side, every level when omitted",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "depth",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Markets"
					],
					"operation": [
						"Get Market Book"
					]
				}
			}
		},
		{
			"displayName": "GET /markets/candles",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Markets"
					],
					"operation": [
						"Get Market Candles"
					]
				}
			}
		},
		{
			"displayName": "Market",
			"name": "market",
			"required": true,
			"description": "Market token address",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "market",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Markets"
					],
					"operation": [
						"Get Market Candles"
					]
				}
			}
		},
		{
			"displayName": "Period",
			"name": "period",
			"required": true,
			"description": "`1h` or `1d`",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "period",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Markets"
					],
					"operation": [
						"Get Market Candles"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "limit",
			"description": "Bars, 1 to 1000, default 500",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Markets"
					],
					"operation": [
						"Get Market Candles"
					]
				}
			}
		},
		{
			"displayName": "To",
			"name": "to",
			"description": "Unix milliseconds: bars opening at or before it, default now",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "to",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Markets"
					],
					"operation": [
						"Get Market Candles"
					]
				}
			}
		},
];
