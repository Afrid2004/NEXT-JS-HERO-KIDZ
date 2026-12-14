import { transporter } from "./mailer";
import { collections, dbConnect } from "@/lib/dbConnect";

export const sendAdminOrderMail = async (order) => {
  try {
    const userCollection = await dbConnect(collections.USERS);

    // Get active Admin and Super Admin users
    // Missing isActive / isSuspended fields will also be included
    const admins = await userCollection
      .find(
        {
          role: { $in: ["admin", "superadmin"] },
          email: { $exists: true, $ne: "" },
          isActive: { $ne: false },
          isSuspended: { $ne: true },
        },
        {
          projection: {
            name: 1,
            email: 1,
            role: 1,
          },
        },
      )
      .toArray();

    console.log("Found Admins:", admins);
    console.log("Admin Count:", admins.length);
    console.log(
      "Admin Emails:",
      admins.map((admin) => admin.email),
    );

    if (!admins.length) {
      console.log("No active Admin or Super Admin found.");
      return;
    }

    const totalItems = order.items.reduce(
      (sum, item) => sum + item.quantity,
      0,
    );

    const products = order.items
      .map(
        (item) => `
          <tr>
            <td style="padding:14px;border-bottom:1px solid #eeeeee;">
              ${item.title}
            </td>
            <td align="center" style="padding:14px;border-bottom:1px solid #eeeeee;">
              ${item.quantity}
            </td>
            <td align="right" style="padding:14px;border-bottom:1px solid #eeeeee;font-weight:600;">
              ৳ ${(item.price * item.quantity).toLocaleString()}
            </td>
          </tr>
        `,
      )
      .join("");

    // Send email separately to every Admin and Super Admin
    const emailResults = await Promise.allSettled(
      admins.map((admin) =>
        transporter.sendMail({
          from: `"Hero Kidz" <${process.env.EMAIL_USER}>`,
          to: admin.email,
          subject: `🛍️ New Order Arrived! (#${order.trackingId})`,

          html: `
            <!DOCTYPE html>
            <html>
            <head>
              <meta charset="UTF-8" />
              <meta name="viewport" content="width=device-width,initial-scale=1.0"/>
            </head>

            <body style="margin:0;padding:30px 15px;background:#f5f7fb;font-family:Arial,Helvetica,sans-serif;color:#374151;">

              <table width="100%" cellpadding="0" cellspacing="0" style="max-width:650px;margin:auto;background:#ffffff;border-radius:15px;overflow:hidden;">

                <tr>
                  <td align="center" style="padding:35px 20px;background:#62b716;color:white;">
                    <h1 style="margin:0;font-size:27px;">
                      🛍️ New Order Arrived!
                    </h1>
                    <p style="margin-bottom:0;">
                      A new order has been placed on Hero Kidz.
                    </p>
                  </td>
                </tr>

                <tr>
                  <td style="padding:30px;">

                    <p>Hello <strong>${admin.name || "Admin"}</strong>,</p>

                    <p>A new customer order needs your attention.</p>

                    <h2 style="font-size:20px;color:#111827;">
                      Order Summary
                    </h2>

                    <table width="100%" cellpadding="10" style="background:#fafafa;border:1px solid #eeeeee;border-radius:10px;">

                      <tr>
                        <td><strong>Tracking ID</strong></td>
                        <td align="right">${order.trackingId}</td>
                      </tr>

                      <tr>
                        <td><strong>Customer</strong></td>
                        <td align="right">${order.username}</td>
                      </tr>

                      <tr>
                        <td><strong>Email</strong></td>
                        <td align="right">${order.email}</td>
                      </tr>

                      <tr>
                        <td><strong>Phone</strong></td>
                        <td align="right">${order.phone}</td>
                      </tr>

                      <tr>
                        <td><strong>Total Items</strong></td>
                        <td align="right">${totalItems}</td>
                      </tr>

                      <tr>
                        <td><strong>Payment</strong></td>
                        <td align="right">${(order.paymentMethod || "").toUpperCase()}</td>
                      </tr>

                      <tr>
                        <td><strong>Status</strong></td>
                        <td align="right">${(order.status || "").toUpperCase()}</td>
                      </tr>

                      <tr>
                        <td><strong>Total Amount</strong></td>
                        <td align="right" style="font-size:20px;font-weight:bold;color:#62b716;">
                          ৳ ${order.totalPrice.toLocaleString()}
                        </td>
                      </tr>

                    </table>

                    <h2 style="font-size:20px;margin-top:30px;">
                      Ordered Products
                    </h2>

                    <table width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #eeeeee;border-radius:10px;">

                      <tr style="background:#f3f4f6;">
                        <th align="left" style="padding:14px;">Product</th>
                        <th align="center" style="padding:14px;">Qty</th>
                        <th align="right" style="padding:14px;">Subtotal</th>
                      </tr>

                      ${products}

                    </table>

                    <h2 style="font-size:20px;margin-top:30px;">
                      Shipping Address
                    </h2>

                    <p style="line-height:1.8;background:#fafafa;padding:18px;border-radius:10px;">
                      <strong>${order.username}</strong><br/>
                      ${order.address}<br/>
                      ${order.city}, ${order.postal}<br/>
                      ${order.country}<br/>
                      Phone: ${order.phone}
                      ${order.note ? `<br/><br/><strong>Note:</strong> ${order.note}` : ""}
                    </p>

                    <p style="margin-top:25px;">
                      Please log in to your Hero Kidz admin dashboard
                      to review and process this order.
                    </p>

                  </td>
                </tr>

                <tr>
                  <td align="center" style="padding:25px;background:#fafafa;color:#6b7280;font-size:13px;">
                    <strong style="font-size:17px;color:#111827;">Hero Kidz</strong>
                    <br/><br/>
                    New Order Notification
                    <br/><br/>
                    © ${new Date().getFullYear()} Hero Kidz. All Rights Reserved.
                  </td>
                </tr>

              </table>

            </body>
            </html>
          `,
        }),
      ),
    );

    // Log individual email sending results
    emailResults.forEach((result, index) => {
      if (result.status === "fulfilled") {
        console.log(
          `Admin Order Email Sent: ${admins[index].email}`,
          result.value.messageId,
        );
      } else {
        console.error(
          `Admin Order Email Failed: ${admins[index].email}`,
          result.reason,
        );
      }
    });
  } catch (error) {
    console.error("Send Admin Order Mail Error:", error);
    throw error;
  }
};
