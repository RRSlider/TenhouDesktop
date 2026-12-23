from pathlib import Path
from PyQt6.QtCore import Qt,QUrl,QTimer,QPoint
from PyQt6.QtGui import QIcon,QColor,QShortcut,QKeySequence
from PyQt6.QtWidgets import QApplication,QWidget,QVBoxLayout,QHBoxLayout,QLabel,QPushButton,QMessageBox
from PyQt6.QtWebEngineWidgets import QWebEngineView
from PyQt6.QtWebEngineCore import QWebEnginePage,QWebEngineProfile,QWebEngineScript
from PyQt6.QtTest import QTest

root=Path(__file__).resolve().parent
app=QApplication(["Tenhou"])
app.setApplicationName("Tenhou")
app.setDesktopFileName("tenhou")
app.setWindowIcon(QIcon(str(root/"icon.ico")))
probe=(root/"welcome4.js").read_text()
url=QUrl("https://tenhou.net/4/")
class Page(QWebEnginePage):
    def acceptNavigationRequest(self,u,kind,main):
        if not main: return True
        return u.scheme()=="https" and u.host()=="tenhou.net"
class Window(QWidget):
    def __init__(self):
        super().__init__()
        self.setWindowTitle("Tenhou · Riichi Mahjong")
        self.resize(1240,935)
        self.setMinimumSize(640,500)
        self.setStyleSheet('''
        QWidget { background:#101326;color:#efeefe; }
        QLabel#logo {font: bold 22px "Noto Serif CJK JP";}
        QLabel#seal {font: bold 16px "Noto Serif CJK JP";background:#b94539;color:#fff6e9;border-radius:3px;padding:3px 7px;}
        QLabel#sub {font: 12px "Noto Sans CJK JP";letter-spacing:2px;color:#b7bbd9;}
        QPushButton {color:#bbbdda;border:1px solid #444869;border-radius:4px;padding:5px 12px;}
        QPushButton:hover {color:white;border-color:#f38376;}
        ''')
        box=QVBoxLayout(self);box.setContentsMargins(0,0,0,0);box.setSpacing(0)
        bar=QHBoxLayout();bar.setContentsMargins(20,11,20,11);bar.setSpacing(14)
        for name,text in (("seal","天鳳"),("logo","Tenhou"),("sub","ONLINE RIICHI")):
            lab=QLabel(text);lab.setObjectName(name);bar.addWidget(lab)
        bar.addStretch()
        bar.addWidget(QLabel("Desktop4K"))
        self.toggle=QPushButton("Full screen   F11")
        self.toggle.clicked.connect(self.full)
        bar.addWidget(self.toggle)
        box.addLayout(bar)
        self.view=QWebEngineView();box.addWidget(self.view,1)
        self.profile=QWebEngineProfile("Tenhou",self)
        self.profile.setHttpAcceptLanguage("en-US,en;q=0.9,ja;q=0.7")
        self.page=Page(self.profile,self.view)
        self.page.setBackgroundColor(QColor("#141831"))
        self.view.setPage(self.page)
        self.clock=QTimer(self);self.clock.timeout.connect(self.inspect)
        self.limit=QTimer(self);self.limit.setSingleShot(True);self.limit.timeout.connect(self.failed)
        self.keys=[]
        for key,fun in [('F11',self.full),('Ctrl+R',self.start)]:
            k=QShortcut(QKeySequence(key),self);k.activated.connect(fun);self.keys.append(k)
        self.start()
    def full(self):
        if self.isFullScreen(): self.showNormal();self.toggle.setText("Full screen   F11")
        else: self.showFullScreen();self.toggle.setText("Window   F11")
    def failed(self):
        self.done=True
        self.clock.stop()
        self.hide()
        self.setAttribute(Qt.WidgetAttribute.WA_DontShowOnScreen,False)
        self.view.hide()
        options=QMessageBox.StandardButton
        choice=QMessageBox.warning(None,"Tenhou","The login screen didn’t load.",options.Retry | options.Close)
        if choice==options.Retry:
            self.start()
        else:
            app.quit()
    def start(self):
        self.done=False; self.clicked=False; self.pending=False
        self.hide()
        self.setAttribute(Qt.WidgetAttribute.WA_DontShowOnScreen,True)

        self.view.show()
        self.layout().activate()
        self.show()
        self.page.setVisible(True)
        self.view.setUrl(url);self.clock.start(200);self.limit.start(35000)
    def inspect(self):
        if self.pending or self.page.url()!=url: return
        self.pending=True
        self.page.runJavaScript(probe,QWebEngineScript.ScriptWorldId.ApplicationWorld.value,self.result)
    def result(self,state):
        self.pending=False
        if self.done or self.page.url()!=url: return
        if state in ('account','manual'): self.reveal()
        elif isinstance(state,list) and len(state)==2 and not self.clicked:
            self.clicked=True
            QTest.mouseClick(self.view.focusProxy(),Qt.MouseButton.LeftButton,pos=QPoint(round(state[0]),round(state[1])))
    def reveal(self):
        self.done=True
        self.clock.stop()
        self.limit.stop()
        self.hide()
        self.setAttribute(Qt.WidgetAttribute.WA_DontShowOnScreen,False)
        self.show()
        self.view.setFocus()
    def closeEvent(self,event):
        self.done=True;self.clock.stop();self.limit.stop()
        self.page.deleteLater()
        super().closeEvent(event)
window=Window()

if __name__=="__main__": app.exec()
