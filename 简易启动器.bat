@echo off
chcp 65001 >nul
echo ========================================
echo   🚀 流程图服务器启动器
echo ========================================
echo.
echo [1/3] 检查环境...
python --version >nul 2>&1
if %errorlevel% equ 0 (
    echo   ✓ Python 已安装
    goto :python
)

node --version >nul 2>&1
if %errorlevel% equ 0 (
    echo   ✓ Node.js 已安装
    goto :node
)

echo   ✗ 未找到 Python 或 Node.js
echo.
echo ========================================
echo   💡 建议：直接双击 swimlane.html 打开
echo ========================================
echo.
pause
exit /b

:python
echo.
echo [2/3] 启动 Python HTTP 服务器（端口 9508）...
echo.
echo ========================================
echo   ✅ 服务器已启动！
echo   🌐 访问地址：http://localhost:9508/swimlane.html
echo   🛑 按 Ctrl+C 停止服务器
echo ========================================
echo.
cd /d "%~dp0"
python -m http.server 9508
goto :end

:node
echo.
echo [2/3] 启动 Node.js HTTP 服务器（端口 9508）...
echo.
echo ========================================
echo   ✅ 服务器已启动！
echo   🌐 访问地址：http://localhost:9508/swimlane.html
echo   🛑 按 Ctrl+C 停止服务器
echo ========================================
echo.
cd /d "%~dp0"
npx http-server -p 9508
goto :end

:end
echo.
echo 服务器已停止
pause
