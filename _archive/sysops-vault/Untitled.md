1. Direct terminal access (quickest test)
If the remote host or device server already exposes the serial port over TCP/Telnet:

- **Telnet / raw TCP:** (for example, `telnet 192.168.1.50 3000`).
- **Terminal emulators (PuTTY, Tera Term, etc.):** Choose **Telnet** or **Raw**, enter the IP and TCP port, and connect. (Baud rate, parity, and stop bits are usually configured on the remote server or device server rather than in a raw TCP client.) [[1](https://unix.stackexchange.com/questions/22545/how-to-connect-to-a-serial-port-as-simple-as-using-ssh)]

2. Create a virtual serial port on Linux (`socat`)
If an app needs a `/dev/...` device node:

bash

```
socat pty,link=$HOME/dev/ttyV0,waitslave tcp:<remote-ip>:<port>
```

Use code with caution.

Then point your app or `minicom` at `~/dev/ttyV0`. Note that user experiences with `socat` vary depending on flow control and buffering—on [Stack Overflow](https://stackoverflow.com/questions/22624653/create-a-virtual-serial-port-connection-over-tcp), commenters had mixed opinions, with some reporting it worked and at least one reporting it did not fit their setup