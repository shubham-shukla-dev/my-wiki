import threading
import time

def daemonThread():
    while True:
        print("Dthread :", time.ctime(time.time()))
        time.sleep(1)

def nondaemonThread(delay):
    print("Starting non daemon thread with delay-", delay)
    print()
    time.sleep(delay)

    print("Exiting non daemon thread with delay-" , delay)


nonDThread = threading.Thread(target=nondaemonThread,args=(3,))
nonDThread2 = threading.Thread(target=nondaemonThread,args=(6,))
DThhread = threading.Thread(target=daemonThread)

DThhread.daemon = True
DThhread.start()
nonDThread.start()
nonDThread2.start()
nonDThread.join()
nonDThread2.join()