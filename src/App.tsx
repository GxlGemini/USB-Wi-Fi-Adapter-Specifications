/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Wifi, 
  Zap, 
  Usb, 
  FileText, 
  Signal, 
  Radio, 
  Monitor, 
  Settings, 
  Download, 
  Image as ImageIcon,
  ZoomIn,
  X,
  RotateCw
} from 'lucide-react';

const products = [
  { id: 'AD081', wifi: ['Wi-Fi 4', '(802.11n)'], speed24: '150M', speed5: '不支持', port: 'USB 2.0', signal: '5dBi', antenna: '外置单天线', os: ['Windows XP/7/10/11', '(XP需要手动安装驱动)'], mimo: '不支持' },
  { id: 'AD081S', wifi: ['Wi-Fi 4', '(802.11n)'], speed24: '150M', speed5: '不支持', port: 'USB 2.0', signal: '1.5dBi', antenna: '内置单天线', os: ['Windows 7/10/11', ''], mimo: '支持' },
  { id: 'AD082', wifi: ['Wi-Fi 6', '(802.11ax)'], speed24: '286M', speed5: '不支持', port: 'USB 2.0', signal: '5dBi', antenna: '外置单天线', os: ['Windows 7-11', 'Linux, UOS'], mimo: '不支持' },
  { id: 'AD083', wifi: ['Wi-Fi 5', '(802.11ac)'], speed24: '200M', speed5: '433M', port: 'USB 2.0', signal: '5dBi', antenna: '外置单天线', os: ['Windows 7/10/11', ''], mimo: '支持' },
  { id: 'AD085', wifi: ['Wi-Fi 5', '(802.11ac)'], speed24: '200M', speed5: '866M', port: 'USB 2.0', signal: '5dBi * 2', antenna: '外置双天线', os: ['Windows XP/Vista/7/8/10/11', '(XP/Vista需手动安装)'], mimo: '支持' },
  { id: 'AD085s', wifi: ['Wi-Fi 5', '(802.11ac)'], speed24: '200M', speed5: '866M', port: 'USB 2.0', signal: '5dBi * 2', antenna: '外置双天线', os: ['Windows XP/Vista/7/8/10/11', '(XP/Vista需手动安装)'], mimo: '支持' },
  { id: 'AD086', wifi: ['Wi-Fi 6', '(802.11ax)'], speed24: '286M', speed5: '不支持', port: 'USB 2.0', signal: '1.5dBi', antenna: '内置单天线', os: ['Windows 7-11', 'Linux, UOS'], mimo: '不支持' },
  { id: 'AD087', wifi: ['Wi-Fi 5', '(802.11ac)'], speed24: '200M', speed5: '433M', port: 'USB 2.0', signal: '5dBi', antenna: '外置单天线', os: ['WiFi: XP/7/10/11', 'BT: Win7-11'], mimo: '支持' },
  { id: 'AD089', wifi: ['Wi-Fi 6', '(802.11ax)'], speed24: '286M', speed5: '600M', port: 'USB 2.0', signal: '5dBi', antenna: '外置单天线', os: ['Windows 10/11', ''], mimo: '支持' },
];

function StatusBadge({ val }: { val: string }) {
  if (val === '不支持') {
    return (
      <div className="flex items-center justify-center gap-1.5 text-gray-400">
        <span className="w-1.5 h-1.5 rounded-full bg-gray-300"></span>
        不支持
      </div>
    );
  }
  if (val === '支持') {
    return (
      <div className="flex items-center justify-center gap-1.5 text-green-500 font-medium bg-green-50/85 px-2.5 py-1 rounded-full border border-green-100 shadow-sm">
        <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
        支持
      </div>
    );
  }
  return <div className="font-semibold text-gray-800">{val}</div>;
}

export default function App() {
  const [hoverCol, setHoverCol] = useState<number | null>(null);
  const [uploadedImages, setUploadedImages] = useState<Record<string, string>>({});
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [zoomedImage, setZoomedImage] = useState<{ id: string; url: string } | null>(null);

  // Fetch product image maps on mount
  const fetchImages = () => {
    return fetch("/api/images")
      .then((res) => {
        if (!res.ok) throw new Error("Server response not ok");
        return res.json();
      })
      .then((data) => {
        setUploadedImages(data);
      })
      .catch((err) => {
        console.error("Failed to load product images:", err);
      });
  };

  useEffect(() => {
    fetchImages();
  }, []);

  const refreshImages = () => {
    setIsRefreshing(true);
    fetchImages().finally(() => {
      // Small timeout to give visual feedback
      setTimeout(() => {
        setIsRefreshing(false);
      }, 400);
    });
  };

  // Helper to attach hover events to standard cells
  const cellProps = (idx: number) => ({
    onMouseEnter: () => setHoverCol(idx),
    onMouseLeave: () => setHoverCol(null),
    className: `py-4 px-4 text-center border-r border-gray-100 transition-colors ${hoverCol === idx ? 'bg-blue-50/40' : 'bg-white'}`
  });

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 flex flex-col items-center font-sans">
      
      <div className="max-w-[2000px] w-full bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden flex flex-col">
        {/* Top Header Controls Info */}
        <div className="p-4 md:px-8 border-b border-gray-150 bg-slate-100/40 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="flex-1">
            <h1 className="text-xl font-bold text-gray-800 tracking-tight">无线网卡产品规格参数对照页面</h1>
            <p className="text-xs text-gray-500 mt-1.5 leading-relaxed max-w-4xl">
              <span className="font-bold text-amber-600 bg-amber-50 px-1.5 py-0.5 rounded border border-amber-200 mr-1.5">安全本地读取模式已激活</span>
               <code className="font-mono font-bold text-slate-700 bg-slate-50 px-1 py-0.5 rounded border border-slate-150"> </code> 
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button 
              onClick={refreshImages}
              disabled={isRefreshing}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-450 text-white text-xs font-bold rounded-lg shadow-sm transition-all active:scale-95 cursor-pointer disabled:cursor-not-allowed"
            >
              <RotateCw size={13} className={isRefreshing ? "animate-spin" : ""} />
              {isRefreshing ? "重扫中..." : "刷新本地对照图"}
            </button>
            <div className="flex items-center gap-1.5 text-xs text-blue-650 bg-blue-50/80 px-3 py-2 rounded-lg border border-blue-100 font-semibold shadow-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"></span>
              目录对照模式
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse min-w-max relative max-w-full">
            <thead>
              <tr className="border-b border-gray-150 bg-white">
                <th className="sticky left-0 bg-white z-20 w-52 text-left py-6 px-6 font-semibold text-gray-700 shadow-[1px_0_0_0_#f3f4f6]">
                  产品 / 产品型号
                </th>
                {products.map((p, idx) => {
                  const imageUrl = uploadedImages[p.id];

                  return (
                    <th 
                      key={p.id} 
                      onMouseEnter={() => setHoverCol(idx)}
                      onMouseLeave={() => setHoverCol(null)}
                      className={`py-6 px-4 font-bold text-gray-900 border-r border-gray-100 transition-colors ${hoverCol === idx ? 'bg-blue-50/60' : 'bg-slate-50'}`}
                    >
                      {/* Product image read-only card space */}
                      <div 
                        className="group relative mx-auto w-28 h-28 mb-3 border border-gray-200 rounded-xl flex flex-col items-center justify-center bg-white shadow-sm overflow-hidden transition-all hover:border-blue-500 hover:shadow"
                        title={imageUrl ? "点击右下角 preview 按钮放大图片" : `请直接放置图片于 uploads/${p.id}/ 目录`}
                      >
                        {imageUrl ? (
                          <>
                            <img 
                              src={imageUrl} 
                              alt={p.id} 
                              className="w-full h-full object-contain p-2 transition-transform group-hover:scale-105 pointer-events-none z-10" 
                              referrerPolicy="no-referrer"
                            />

                            {/* Corner zoom preview button with higher z-index (z-40) to intercept clicks securely */}
                            <button
                              type="button"
                              onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                setZoomedImage({ id: p.id, url: imageUrl });
                              }}
                              className="absolute bottom-1.5 right-1.5 bg-slate-900/85 hover:bg-blue-600 text-white p-1.5 rounded-lg shadow-md z-40 transition-all hover:scale-110 cursor-pointer flex items-center justify-center"
                              title="点击放大预览"
                            >
                              <ZoomIn size={14} className="stroke-[2.5]" />
                            </button>
                          </>
                        ) : (
                          <div className="flex flex-col items-center justify-center text-gray-400 p-2 text-center pointer-events-none z-10">
                            <ImageIcon size={22} strokeWidth={1.5} className="text-gray-300 mb-1" />
                            <span className="text-[10px] text-gray-400 font-medium">暂无对应图</span>
                            <span className="text-[8px] text-gray-400 font-mono mt-1 bg-gray-50 border border-gray-100 px-1 py-0.5 rounded leading-none block select-text">
                              uploads/{p.id}/
                            </span>
                          </div>
                        )}
                      </div>
                      <div className="text-[14px] font-extrabold tracking-tight text-slate-800">{p.id}</div>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody>
              {/* Wi-Fi 协议 */}
              <tr className="border-b border-gray-100">
                <td className="sticky left-0 bg-blue-50/45 backdrop-blur z-10 text-left py-4 px-6 border-r border-gray-150 border-l-4 border-l-blue-500 shadow-[1px_0_0_0_#f3f4f6]">
                  <div className="flex items-center gap-3">
                    <div className="bg-blue-600 text-white p-2 rounded-lg transition-transform hover:scale-105 shadow-sm">
                      <Wifi size={16} />
                    </div>
                    <span className="font-bold text-blue-950 text-[13px]">WiFi 协议</span>
                  </div>
                </td>
                {products.map((p, idx) => (
                  <td key={p.id} {...cellProps(idx)}>
                    <div className="flex flex-col font-medium text-gray-800">
                      <span className="font-bold text-[13px] text-slate-800">{p.wifi[0]}</span>
                      <span className="text-[11px] text-gray-400 font-normal">{p.wifi[1]}</span>
                    </div>
                  </td>
                ))}
              </tr>

              {/* 2.4G 速率 */}
              <tr className="border-b border-gray-100">
                <td className="sticky left-0 bg-amber-50/45 backdrop-blur z-10 text-left py-4 px-6 border-r border-gray-150 border-l-4 border-l-amber-550 border-l-amber-500 shadow-[1px_0_0_0_#f3f4f6]">
                  <div className="flex items-center gap-3">
                    <div className="bg-amber-500 text-white p-2 rounded-lg transition-transform hover:scale-105 shadow-sm">
                      <Zap size={16} />
                    </div>
                    <span className="font-bold text-amber-950 text-[13px]">2.4G 速率</span>
                  </div>
                </td>
                {products.map((p, idx) => (
                  <td key={p.id} {...cellProps(idx)}>
                    <StatusBadge val={p.speed24} />
                  </td>
                ))}
              </tr>

              {/* 5G 速率 */}
              <tr className="border-b border-gray-100">
                <td className="sticky left-0 bg-purple-50/45 backdrop-blur z-10 text-left py-4 px-6 border-r border-gray-150 border-l-4 border-l-purple-500 shadow-[1px_0_0_0_#f3f4f6]">
                  <div className="flex items-center gap-3">
                    <div className="bg-purple-600 text-white p-2 rounded-lg transition-transform hover:scale-105 shadow-sm">
                      <Zap size={16} />
                    </div>
                    <span className="font-bold text-purple-950 text-[13px]">5G 速率</span>
                  </div>
                </td>
                {products.map((p, idx) => (
                  <td key={p.id} {...cellProps(idx)}>
                    <StatusBadge val={p.speed5} />
                  </td>
                ))}
              </tr>

              {/* 接口版本 */}
              <tr className="border-b border-gray-100">
                <td className="sticky left-0 bg-sky-50/45 backdrop-blur z-10 text-left py-4 px-6 border-r border-gray-150 border-l-4 border-l-sky-500 shadow-[1px_0_0_0_#f3f4f6]">
                  <div className="flex items-center gap-3">
                    <div className="bg-sky-500 text-white p-2 rounded-lg transition-transform hover:scale-105 shadow-sm">
                      <Usb size={16} />
                    </div>
                    <span className="font-bold text-sky-950 text-[13px]">接口版本</span>
                  </div>
                </td>
                {products.map((p, idx) => (
                  <td key={p.id} {...cellProps(idx)}>
                    <div className="font-semibold text-gray-800">{p.port}</div>
                  </td>
                ))}
              </tr>

              {/* 驱动类型  */}
              <tr className="border-b border-gray-100 bg-white">
                <td className="sticky left-0 bg-emerald-50/45 backdrop-blur z-10 text-left py-4 px-6 border-r border-gray-150 border-l-4 border-l-emerald-500 shadow-[1px_0_0_0_#f3f4f6]">
                  <div className="flex items-center gap-3">
                    <div className="bg-emerald-600 text-white p-2 rounded-lg transition-transform hover:scale-105 shadow-sm">
                      <FileText size={16} />
                    </div>
                    <span className="font-bold text-emerald-950 text-[13px]">驱动类型</span>
                  </div>
                </td>
                <td colSpan={products.length} className="py-4 px-6 text-left hover:bg-slate-50/20 transition-colors">
                  <div className="border-l-[3px] border-emerald-500 pl-3 py-0.5 text-gray-800 font-medium text-[13.5px]">
                    Windows内置驱动 <span className="text-gray-400 font-normal">（XP/Vista需手动安装驱动，其余系统建议前往官网下载驱动）</span>
                  </div>
                </td>
              </tr>

              {/* 信号强度 */}
              <tr className="border-b border-gray-100">
                <td className="sticky left-0 bg-indigo-50/45 backdrop-blur z-10 text-left py-4 px-6 border-r border-gray-150 border-l-4 border-l-indigo-500 shadow-[1px_0_0_0_#f3f4f6]">
                  <div className="flex items-center gap-3">
                    <div className="bg-indigo-600 text-white p-2 rounded-lg transition-transform hover:scale-105 shadow-sm">
                      <Signal size={16} />
                    </div>
                    <span className="font-bold text-indigo-950 text-[13px]">信号强度</span>
                  </div>
                </td>
                {products.map((p, idx) => (
                  <td key={p.id} {...cellProps(idx)}>
                    <div className="font-bold text-slate-800">{p.signal}</div>
                  </td>
                ))}
              </tr>

              {/* 天线规格 */}
              <tr className="border-b border-gray-100">
                <td className="sticky left-0 bg-rose-50/45 backdrop-blur z-10 text-left py-4 px-6 border-r border-gray-150 border-l-4 border-l-rose-500 shadow-[1px_0_0_0_#f3f4f6]">
                  <div className="flex items-center gap-3">
                    <div className="bg-rose-550 bg-rose-500 text-white p-2 rounded-lg transition-transform hover:scale-105 shadow-sm">
                      <Radio size={16} />
                    </div>
                    <span className="font-bold text-rose-950 text-[13px]">天线规格</span>
                  </div>
                </td>
                {products.map((p, idx) => (
                  <td key={p.id} {...cellProps(idx)}>
                    <div className="font-medium text-gray-800">{p.antenna}</div>
                  </td>
                ))}
              </tr>

              {/* 操作系统 */}
              <tr className="border-b border-gray-100">
                <td className="sticky left-0 bg-teal-50/45 backdrop-blur z-10 text-left py-4 px-6 border-r border-gray-150 border-l-4 border-l-teal-500 shadow-[1px_0_0_0_#f3f4f6]">
                  <div className="flex items-center gap-3">
                    <div className="bg-teal-500 text-white p-2 rounded-lg transition-transform hover:scale-105 shadow-sm">
                      <Monitor size={16} />
                    </div>
                    <span className="font-bold text-teal-950 text-[13px]">操作系统</span>
                  </div>
                </td>
                {products.map((p, idx) => (
                  <td key={p.id} {...cellProps(idx)}>
                    <div className="flex flex-col items-center justify-center text-center font-medium text-gray-650 text-[13px] leading-snug space-y-0.5">
                      <span className="font-medium text-[13px] text-slate-800">{p.os[0]}</span>
                      {p.os[1] && <span className="text-[11px] text-gray-400 font-normal">{p.os[1]}</span>}
                    </div>
                  </td>
                ))}
              </tr>

              {/* 模拟AP功能 */}
              <tr className="border-b border-gray-100 bg-white">
                <td className="sticky left-0 bg-orange-50/45 backdrop-blur z-10 text-left py-4 px-6 border-r border-gray-150 border-l-4 border-l-orange-500 shadow-[1px_0_0_0_#f3f4f6]">
                  <div className="flex items-center gap-3">
                    <div className="bg-orange-500 text-white p-2 rounded-lg transition-transform hover:scale-105 shadow-sm">
                      <Settings size={16} />
                    </div>
                    <span className="font-bold text-orange-950 text-[13px]">模拟AP功能</span>
                  </div>
                </td>
                <td colSpan={products.length} className="py-4 px-6 text-left hover:bg-slate-50/20 transition-colors">
                  <div className="border-l-[3px] border-orange-500 pl-3 py-0.5 text-gray-800 font-medium text-[13.5px]">
                    支持 <span className="text-gray-400 font-normal ml-1">（Windows 10/11 系统全面支持模拟AP热点发射功能）</span>
                  </div>
                </td>
              </tr>

              {/* MIMO技术 */}
              <tr>
                <td className="sticky left-0 bg-fuchsia-50/45 backdrop-blur z-10 text-left py-4 px-6 border-r border-gray-150 border-l-4 border-l-fuchsia-500 shadow-[1px_0_0_0_#f3f4f6]">
                  <div className="flex items-center gap-3">
                    <div className="bg-fuchsia-550 bg-fuchsia-500 text-white p-2 rounded-lg transition-transform hover:scale-105 shadow-sm">
                      <Settings size={16} />
                    </div>
                    <span className="font-bold text-fuchsia-950 text-[13px]">MIMO技术</span>
                  </div>
                </td>
                {products.map((p, idx) => (
                  <td key={p.id} {...cellProps(idx)}>
                    <StatusBadge val={p.mimo} />
                  </td>
                ))}
              </tr>

            </tbody>
          </table>
        </div>
        
        {/* Footer Area */}
        <div className="flex flex-col lg:flex-row justify-between items-start md:items-end p-5 md:px-8 md:py-6 border-t border-gray-200 bg-white gap-4 relative z-20">
          <button
           onClick={() => window.open("https://www.dmlife.cn/zhichi/", "_blank")}
           className="flex items-center justify-center gap-2 bg-[#1B2538] text-white px-6 py-2.5 rounded-lg text-sm font-medium hover:bg-slate-800 transition-colors shadow-sm w-full md:w-auto cursor-pointer">
            <Download size={16} />
            前往官网下载驱动
          </button>
          <div className="text-left md:text-right text-[13px] text-gray-500 space-y-2 mt-2 md:mt-0 font-medium w-full">
            <p>
              <span className="text-red-500 mr-2">兼容性提示:</span> 
              Linux支持内核V3.10-6.2.0 | 麒麟V4/V10 | 统信UOS V20 | MacOS仅支持Intel芯片/Win7-11内置驱动模式
            </p>
            <p>建议使用距离: 5~10米 (视具体环境而定，避免穿墙)</p>
          </div>
        </div>

      </div>

      {/* Modern Zoom Lightbox Overlay Modal */}
      {zoomedImage && (
        <div 
          onClick={() => setZoomedImage(null)}
          className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-[9999] flex items-center justify-center p-4 transition-all duration-300"
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full bg-white rounded-2xl shadow-2xl overflow-hidden p-6 flex flex-col items-center animate-[scaleIn_0.2s_ease-out]"
          >
            {/* Elegant Close Button */}
            <button 
              onClick={() => setZoomedImage(null)}
              className="absolute top-4 right-4 bg-gray-100 hover:bg-gray-200 text-gray-700 hover:text-gray-900 rounded-full p-2 transition-colors cursor-pointer"
              title="关闭预览"
            >
              <X size={18} />
            </button>
            
            <div className="text-center mb-4">
              <h2 className="text-lg font-extrabold text-slate-800">{zoomedImage.id} 产品设计图展示</h2>
              <p className="text-xs text-slate-400 mt-1">本地服务器图片地址: {zoomedImage.url}</p>
            </div>

            <div className="flex-1 overflow-auto flex items-center justify-center bg-slate-50 rounded-xl p-4 border border-gray-150 w-full min-h-[300px] md:min-h-[480px]">
              <img 
                src={zoomedImage.url} 
                alt={zoomedImage.id} 
                className="max-w-full max-h-[65vh] object-contain rounded-lg shadow-sm" 
                referrerPolicy="no-referrer"
              />
            </div>
            
            <div className="mt-5 flex gap-3">
              <button 
                onClick={() => setZoomedImage(null)}
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2 rounded-lg text-sm transition-colors shadow-sm cursor-pointer"
              >
                关闭预览
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
